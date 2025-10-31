import express from "express";
import { fileURLToPath } from "url";
import { dirname } from "path";
import open from "open";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Folder public
app.use(express.static("public"));

// Routing ke masing-masing halaman
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.get("/about", (req, res) => {
  res.sendFile(__dirname + "/public/about.html");
});

app.get("/hobi", (req, res) => {
  res.sendFile(__dirname + "/public/hobi.html");
});

app.get("/kontak", (req, res) => {
  res.sendFile(__dirname + "/public/kontak.html");
});

// Contoh route mahasiswa
app.get("/mahasiswa/:nim", (req, res) => {
  const nim = req.params.nim;
  res.send(`Routing GET /mahasiswa/${nim} dengan NIM: ${nim}`);
});

app.post("/mahasiswa", (req, res) => {
  res.send("Routing POST /mahasiswa untuk menambahkan mahasiswa baru");
});

app.delete("/mahasiswa/:nim", (req, res) => {
  const nim = req.params.nim;
  res.send(`Routing DELETE /mahasiswa/${nim} untuk menghapus data mahasiswa`);
});

// Jalankan server
const hostname = "127.0.0.1";
const port = 3000;

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}`);
  open(`http://${hostname}:${port}`);
});