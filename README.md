# To-Do Fullstack (Frontend + Express)
 
Website To-Do yang terhubung ke server Express. Semua data diambil dan disimpan di server
(array sementara, kembali ke awal jika server di-restart). Frontend tidak lagi memakai
array lokal maupun localStorage.
 
## Struktur
 
```
backend/      Server Express (server.js, package.json)
frontend/     Website To-Do (index.html, style.css, script.js)
screenshots/  Screenshot untuk pengumpulan (buat sendiri)
```
 
## Menjalankan
 
1. Backend:
   ```bash
   cd backend
   npm install
   node server.js
   ```
   Server aktif di `http://localhost:3000`.
2. Frontend: buka `frontend/index.html` lewat Live Server atau langsung di browser.
 
## Endpoint
 
| Method | URL                 | Keterangan                          |
|--------|---------------------|-------------------------------------|
| GET    | `/api/todos`        | Ambil seluruh to-do                 |
| POST   | `/api/todos`        | Tambah to-do baru (body: `text`)    |
| DELETE | `/api/todos/:id`    | Hapus to-do (404 jika id tidak ada) |
 
## Alur frontend (State Sync)
 
- Halaman dimuat -> `ambilTodos()` (GET) -> `tampilkan(data)`.
- Form submit -> validasi -> `tambahTodo(teks)` (POST) -> jika berhasil `ambilTodos()`.
- Klik Hapus -> `hapusTodo(id)` (DELETE) -> jika berhasil `ambilTodos()`.
- `tampilkan()` selalu mengosongkan daftar sebelum merender ulang, jadi item tidak dobel.
- Jika server mati, daftar menampilkan "Maaf, data gagal dimuat".
 
## Deploy (opsional)
 
Frontend yang sudah online hanya bisa mengakses backend yang juga online. Setelah backend
di-deploy, ganti `API_URL` di `frontend/script.js` dengan URL backend tersebut.
