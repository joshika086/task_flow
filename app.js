
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const count = document.getElementById("count");

let tasks = loadTasks();
let currentFilter = "all";

// Load saved tasks from the browser
function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem("tasks"));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

// Save tasks to the browser
function saveTasks() {
    try {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (error) {
        alert("Unable to save tasks in this browser.");
    }
}

// Display tasks on the page
function renderTasks() {
    list.replaceChildren();

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "done") return task.done;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.done ? "task done" : "task";
        li.dataset.id = task.id;

        const span = document.createElement("span");
        span.textContent = task.text;

        const toggle = document.createElement("button");
        toggle.className = "toggle";
        toggle.dataset.action = "toggle";
        toggle.textContent = task.done ? "Undo" : "Done";

        const del = document.createElement("button");
        del.className = "delete";
        del.dataset.action = "delete";
        del.textContent = "Delete";

        li.append(span, toggle, del);
        list.append(li);
    });

    const remaining = tasks.filter(task => !task.done).length;
    count.textContent = remaining + " tasks remaining";
}

// Add a new task
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") return;

    tasks.push({
        id: Date.now() + Math.random(),
        text: text,
        done: false
    });

    input.value = "";
    saveTasks();
    renderTasks();
});

// Complete or delete a task
list.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    const action = button.dataset.action;
    const li = button.closest("li");
    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (action === "toggle") {
        const task = tasks.find(task => task.id === id);
        if (task) task.done = !task.done;
    }

    saveTasks();
    renderTasks();
});

// Filter tasks
document.querySelector(".filters").addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    currentFilter = button.dataset.filter;

    document.querySelectorAll(".filters button").forEach(btn => {
        btn.classList.toggle("active", btn === button);
    });

    renderTasks();
});

// Remove all completed tasks
document.getElementById("clearCompleted").addEventListener("click", function () {
    tasks = tasks.filter(task => !task.done);
    saveTasks();
    renderTasks();
});

// Display saved tasks when the page opens
renderTasks();
