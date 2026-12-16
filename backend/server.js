const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware: harus dipasang SEBELUM route
app.use(cors());
app.use(express.json());

// Data sementara (hilang saat server di-restart)
let todos = [
  { id: 1, text: "Belajar Express.js", completed: false },
  { id: 2, text: "Membuat REST API", completed: false },
  { id: 3, text: "Testing dengan Postman", completed: true },
];
let nextId = 4;

// GET /api/todos -> kirim seluruh to-do
app.get("/api/todos", (req, res) => {
  res.json({
    success: true,
    message: "Data to-do berhasil diambil",
    data: todos,
  });
});

// POST /api/todos -> tambah to-do baru
app.post("/api/todos", (req, res) => {
  const text = req.body && req.body.text;

  // Nilai tambah: tolak text kosong (termasuk yang hanya berisi spasi)
  if (typeof text !== "string" || text.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Text to-do tidak boleh kosong",
    });
  }

  const newTodo = {
    id: nextId++,
    text: text.trim(),
    completed: false,
  };
  todos.push(newTodo);

  res.json({
    success: true,
    message: "To-do berhasil ditambahkan",
    data: newTodo,
  });
});

// DELETE /api/todos/:id -> hapus to-do berdasarkan id
app.delete("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id); // req.params.id berupa teks
  const index = todos.findIndex((todo) => todo.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "To-do tidak ditemukan",
    });
  }

  todos.splice(index, 1);
  res.json({ success: true, message: "To-do berhasil dihapus" });
});

app.listen(PORT, () => {
  console.log(`Server aktif di http://localhost:${PORT}`);
});
