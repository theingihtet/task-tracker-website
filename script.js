let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "today";

/* ---------------- SAVE ---------------- */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ---------------- ADD TASK ---------------- */
function addTask() {
    const title = document.getElementById("taskInput").value;
    const date = document.getElementById("taskDate").value;
    const time = document.getElementById("taskTime").value;

    if (!title || !date) return;

    tasks.push({
        id: Date.now(),
        title,
        date,
        time,
        done: false
    });

    document.getElementById("taskInput").value = "";

    saveTasks();
    renderTasks();
}

/* ---------------- TOGGLE DONE ---------------- */
function toggleDone(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
    );

    saveTasks();
    renderTasks();
}

/* ---------------- DELETE TASK ---------------- */
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

/* ---------------- FILTER SYSTEM ---------------- */
function setFilter(filter) {
    currentFilter = filter;

    document.querySelectorAll(".filter").forEach(btn => {
        btn.classList.remove("active");
    });

    event.target.classList.add("active");

    renderTasks();
}

/* ---------------- FILTER LOGIC ---------------- */
function isInFilter(task) {
    const today = new Date();
    const taskDate = new Date(task.date);

    if (currentFilter === "today") {
        return taskDate.toDateString() === today.toDateString();
    }

    if (currentFilter === "week") {
        const diff = (taskDate - today) / (1000 * 60 * 60 * 24);
        return diff >= 0 && diff <= 7;
    }

    if (currentFilter === "month") {
        return (
            taskDate.getMonth() === today.getMonth() &&
            taskDate.getFullYear() === today.getFullYear()
        );
    }

    return true;
}

/* ---------------- RENDER TASKS ---------------- */
function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks
        .filter(isInFilter)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .forEach(task => {
            const li = document.createElement("li");

            li.innerHTML = `
                <span class="${task.done ? "done" : ""}"
                      onclick="toggleDone(${task.id})">
                    ${task.title}
                    <small style="opacity:0.6;">
                        ${task.date} ${task.time || ""}
                    </small>
                </span>

                <button class="delete" onclick="deleteTask(${task.id})">✕</button>
            `;

            list.appendChild(li);
        });
}

/* ---------------- THEME TOGGLE ---------------- */
function toggleTheme() {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
}

/* ---------------- LOAD THEME ---------------- */
(function () {
    const theme = localStorage.getItem("theme");

    if (theme === "light") {
        document.body.classList.add("light");
    }
})();

/* ---------------- INIT ---------------- */
renderTasks();