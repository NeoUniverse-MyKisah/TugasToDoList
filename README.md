# Server To-Do dengan Express.js

REST API sederhana untuk mengelola data to-do. Data disimpan di array sementara,
jadi kembali ke awal setiap kali server di-restart.

## Menjalankan

```bash
npm install
node server.js
```

Server aktif di `http://localhost:3000`. Jika port sudah terpakai, ubah nilai `PORT`
di `server.js` dan sesuaikan URL di Postman.

## Endpoint

| Method | URL              | Keterangan                         |
|--------|------------------|------------------------------------|
| GET    | `/api/todos`     | Mengambil seluruh to-do            |
| POST   | `/api/todos`     | Menambah to-do baru (body: `text`) |

POST dengan `text` kosong dibalas `400` dengan `success: false`.

## Testing dengan Postman

1. **GET**: method GET, URL `http://localhost:3000/api/todos`, klik Send.
2. **POST**: method POST, URL yang sama. Tab Body, pilih raw, ubah tipe ke JSON, isi:
   ```json
   { "text": "Belajar CORS" }
   ```
   Klik Send.
3. Jalankan GET sekali lagi untuk memastikan data baru muncul.
4. Screenshot GET dan POST (method, URL, dan respons harus kelihatan), simpan di folder `screenshots/`.
