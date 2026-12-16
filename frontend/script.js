const API_URL = "http://localhost:3000/api/todos";

const form = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const daftar = document.getElementById("taskList");
const pesan = document.getElementById("message");
const emptyState = document.getElementById("emptyState");

// ---------- Pesan peringatan di halaman (bukan alert) ----------
function tampilkanPesan(teks) {
  pesan.textContent = teks;
  taskInput.classList.toggle("invalid", teks !== "");
}

// ---------- Render daftar dari data server ----------
function tampilkan(todos) {
  daftar.textContent = ""; // kosongkan dulu supaya item tidak dobel
  daftar.className = "task-list";

  todos.forEach(function (todo) {
    const li = document.createElement("li");
    li.className = "task-item" + (todo.completed ? " done" : "");

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = todo.text; // textContent: aman dari injeksi HTML

    const tombolHapus = document.createElement("button");
    tombolHapus.className = "delete-btn";
    tombolHapus.type = "button";
    tombolHapus.textContent = "Hapus";
    tombolHapus.addEventListener("click", function () {
      hapusTodo(todo.id);
    });

    li.appendChild(span);
    li.appendChild(tombolHapus);
    daftar.appendChild(li);
  });

  emptyState.hidden = todos.length > 0;
}

// ---------- Read ----------
async function ambilTodos() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Status respons: " + response.status);
    }
    const hasil = await response.json();
    tampilkan(hasil.data);
  } catch (error) {
    console.log("Detail error:", error.message);
    daftar.textContent = "Maaf, data gagal dimuat";
    daftar.className = "task-list error";
    emptyState.hidden = true;
  }
}

// ---------- Create ----------
// Mengembalikan true jika berhasil, supaya form tahu kapan input boleh dikosongkan.
async function tambahTodo(text) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (response.ok) {
      await ambilTodos(); // State sync: ambil ulang data dari server
      return true;
    }

    const hasil = await response.json();
    tampilkanPesan(hasil.message || "Gagal menambah tugas.");
  } catch (error) {
    console.log("Detail error:", error.message);
    tampilkanPesan("Tidak dapat terhubung ke server.");
  }
  return false;
}

// ---------- Delete ----------
async function hapusTodo(id) {
  try {
    const response = await fetch(API_URL + "/" + id, { method: "DELETE" });

    if (response.ok) {
      tampilkanPesan("");
      ambilTodos(); // State sync
    } else if (response.status === 404) {
      // Item sudah tidak ada di server (misalnya dihapus dari tab lain)
      tampilkanPesan("Tugas sudah tidak ada di server.");
      ambilTodos();
    } else {
      tampilkanPesan("Gagal menghapus tugas.");
    }
  } catch (error) {
    console.log("Detail error:", error.message);
    tampilkanPesan("Tidak dapat terhubung ke server.");
  }
}

// ---------- Event listener ----------
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const teks = taskInput.value.trim();
  if (teks === "") {
    tampilkanPesan("Tugas tidak boleh kosong!");
    taskInput.focus();
    return;
  }

  tampilkanPesan("");
  addBtn.disabled = true; // cegah klik ganda selama request berjalan
  const berhasil = await tambahTodo(teks);
  addBtn.disabled = false;

  if (berhasil) {
    taskInput.value = "";
  }
  taskInput.focus();
});

taskInput.addEventListener("input", function () {
  if (taskInput.value.trim() !== "") tampilkanPesan("");
});

// ---------- Saat halaman dimuat ----------
daftar.textContent = "Memuat data...";
daftar.className = "task-list loading";
ambilTodos();
