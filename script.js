const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");
const emptyState = document.getElementById("emptyState");

const STORAGE_KEY = "todo-tasks";

// Data tugas
let tasks = loadTasks();

// ---------- localStorage ----------
function loadTasks() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ---------- Pesan validasi ----------
function showMessage(text) {
  message.textContent = text;
  taskInput.classList.toggle("invalid", text !== "");
}

// ---------- Create ----------
function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    showMessage("Tugas tidak boleh kosong!");
    taskInput.focus();
    return;
  }

  showMessage("");
  tasks.push({ id: Date.now(), text: text, done: false });
  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskInput.focus();
}

// ---------- Update ----------
function toggleTask(id) {
  const task = tasks.find(function (t) { return t.id === id; });
  if (task) {
    task.done = !task.done;
    saveTasks();
    renderTasks();
  }
}

// ---------- Delete ----------
function deleteTask(id) {
  tasks = tasks.filter(function (t) { return t.id !== id; });
  saveTasks();
  renderTasks();
}

// ---------- Read (render daftar) ----------
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.className = "task-item" + (task.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", function () {
      toggleTask(task.id);
    });

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text; // textContent: aman dari injeksi HTML
    span.addEventListener("click", function () {
      toggleTask(task.id);
    });

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.type = "button";
    delBtn.textContent = "Hapus";
    delBtn.addEventListener("click", function () {
      deleteTask(task.id);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });

  emptyState.style.display = tasks.length === 0 ? "block" : "none";
}

// ---------- Event listener ----------
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTask();
});

taskInput.addEventListener("input", function () {
  if (taskInput.value.trim() !== "") showMessage("");
});

// Tampilkan data saat halaman dimuat
renderTasks();
