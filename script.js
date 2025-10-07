// DOM Elements
const taskForm = document.querySelector("#task-form");
const titleInput = document.querySelector("#title");
const descInput = document.querySelector("#description");
const dateInput = document.querySelector("#due-date");
const priorityInput = document.querySelector("#priority");
const taskList = document.querySelector("#task-list");

// Stats
const totalTasks = document.querySelector("#total-tasks");
const pendingTasks = document.querySelector("#pending-tasks");
const completedTasks = document.querySelector("#completed-tasks");

// Retrieve tasks from localStorage or set empty
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ----------------------- Render Tasks -----------------------
function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = `<p class="text-center text-muted">No tasks yet.</p>`;
    updateStats();
    return;
  }

  tasks.forEach((task, index) => {
    const card = document.createElement("div");
    card.className = `task-card border-start border-4 ${
      task.priority === "High"
        ? "border-danger"
        : task.priority === "Medium"
        ? "border-warning"
        : "border-success"
    }`;
    card.innerHTML = `
      <div class="task-header">
        <h5 class="${task.completed ? "text-decoration-line-through text-muted" : ""}">${task.title}</h5>
        <span class="badge ${
          task.priority === "High"
            ? "bg-danger"
            : task.priority === "Medium"
            ? "bg-warning text-dark"
            : "bg-success"
        }">${task.priority}</span>
      </div>
      <p class="${task.completed ? "text-decoration-line-through text-muted" : ""}">
        ${task.description}
      </p>
      <p><i class="fa fa-calendar"></i> <b>Due:</b> ${task.dueDate}</p>
      <div class="task-actions d-flex justify-content-between">
        ${
          task.completed
            ? `<button class="btn btn-outline-success btn-sm undo-btn" data-index="${index}"><i class="fa fa-undo"></i> Undo</button>`
            : `<button class="btn btn-outline-success btn-sm complete-btn" data-index="${index}"><i class="fa fa-check"></i> Complete</button>`
        }
        <div>
          <button class="btn btn-outline-primary btn-sm edit-btn" data-index="${index}"><i class="fa fa-edit"></i></button>
          <button class="btn btn-outline-danger btn-sm delete-btn" data-index="${index}"><i class="fa fa-trash"></i></button>
        </div>
      </div>
    `;
    taskList.appendChild(card);
  });

  updateStats();
}

// ----------------------- Add / Edit Task -----------------------
let editIndex = -1;

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  const dueDate = dateInput.value;
  const priority = priorityInput.value;

  if (!title || !dueDate) {
    alert("Please fill all required fields!");
    return;
  }

  const taskData = {
    title,
    description,
    dueDate,
    priority,
    completed: false,
  };

  if (editIndex === -1) {
    tasks.push(taskData);
  } else {
    tasks[editIndex] = taskData;
    editIndex = -1;
  }

  saveTasks();
  renderTasks();
  taskForm.reset();
});

// ----------------------- Complete / Undo / Delete / Edit -----------------------
taskList.addEventListener("click", (e) => {
  const index = e.target.dataset.index;
  if (e.target.closest(".delete-btn")) {
    tasks.splice(index, 1);
  } else if (e.target.closest(".complete-btn")) {
    tasks[index].completed = true;
  } else if (e.target.closest(".undo-btn")) {
    tasks[index].completed = false;
  } else if (e.target.closest(".edit-btn")) {
    editIndex = index;
    const t = tasks[index];
    titleInput.value = t.title;
    descInput.value = t.description;
    dateInput.value = t.dueDate;
    priorityInput.value = t.priority;
  }
  saveTasks();
  renderTasks();
});

// ----------------------- Update Counters -----------------------
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  totalTasks.textContent = total;
  completedTasks.textContent = completed;
  pendingTasks.textContent = pending;
}

// ----------------------- Save to Local Storage -----------------------
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ----------------------- Initial Load -----------------------
document.addEventListener("DOMContentLoaded", renderTasks);
