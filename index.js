const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "toko_buku"
});

db.connect((err) => {
    if (err) {
        console.log("Koneksi gagal: ", err);
    } else {
        console.log("Database terhubung");
    }
});

app.get("/books", (req, res) => {
    const sql = "select * from books";

    db.query(sql, (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(result);
        }
    });
});

app.post("/books", (req, res) => {
    const {title, author, price, stock} = req.body;

    const sql = `
        Insert into books
        (title, author, price, stock)
        values (?, ?, ?, ?)
    `;
    db.query(sql, [title, author, price, stock], (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json ({
                message: "Data berhasil ditambahkan",
                id: result.insertId
            });
        }
    });
});

app.listen(3000, () => {
    console.log("Server jalan di http://localhost:3000");
});