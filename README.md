TaskFlow

A simple to-do list built with plain HTML, CSS and JavaScript. Tasks can be added, marked done, deleted and filtered, and they are still there after you reload the page.

Live app: https://taskflow-chi-hazel.vercel.app/
Code: https://github.com/joshika086/task_flow

Features
Add a task with the Add button or the Enter key
Empty or whitespace-only tasks are ignored
Mark a task as done (or undo it) and delete it
Filter the list by All, Active or Done
Clear all completed tasks at once
Live count of tasks remaining
Completed tasks are shown with a line-through
Tasks persist across page reloads using localStorage
Project structure
task_flow/
├── index.html   # page structure: form, counter, filters, task list
├── style.css    # layout and styling
└── app.js       # state, rendering, events and storage
How data is saved and loaded

All tasks live in one array called tasks. Each task is an object like this:

js
{ id: 1734250000000.42, text: "Buy milk", done: false }

Saving. localStorage can only store text, so saveTasks() converts the array with JSON.stringify(tasks) and stores it under the key "tasks". It is called after every change: adding, toggling, deleting and clearing completed tasks. The call is wrapped in try/catch so the app shows a message instead of crashing if storage is unavailable.

Loading. When the page starts, loadTasks() reads the "tasks" key and converts it back with JSON.parse. It runs inside try/catch and checks Array.isArray, so if the stored data is missing, corrupted or the wrong shape, the app falls back to an empty list instead of breaking. After loading, renderTasks() draws the saved tasks on the page.

Rendering. renderTasks() rebuilds the whole list from the tasks array every time something changes, instead of editing the page by hand. This keeps the screen and the saved data in sync. The remaining-tasks counter is calculated from the full array, so it stays correct whichever filter is selected.

Concepts practised
DOM manipulation: creating elements with createElement and updating them with textContent
Events: form submit (covers click and Enter), and one delegated click listener on the list that uses data-action attributes to tell Toggle from Delete
Browser storage: localStorage with JSON.stringify and JSON.parse
State management: a single source of truth (tasks) with a render function that draws from it
Security note

User text is always inserted with textContent, never innerHTML, so a task like <img src=x onerror=alert(1)> is shown as plain text and cannot inject code.

Run locally
Clone the repo: git clone https://github.com/joshika086/task_flow.git
Open the folder in VS Code and start it with the Live Server extension (or just open index.html in a browser).
How I tested it
Added 10 tasks, reloaded the page and confirmed they were all still there
Opened the app in a private window and confirmed a first-time visitor sees an empty list
Set localStorage.tasks to invalid JSON in dev tools and confirmed the page still loads
Tried submitting empty and space-only input and confirmed nothing is added
Checked that the counter updates correctly when adding, completing, deleting and clearing tasks
