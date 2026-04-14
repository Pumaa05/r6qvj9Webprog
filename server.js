const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use(express.static('public'));

let jatekok = [{ nev: "The Witcher 3", mufaj: "RPG", ar: 9000 }];

app.get('/api/jatekok', (req, res) => {
    
    const rendezettJatekok = [...jatekok].sort((a, b) => b.ar - a.ar);
    res.json(rendezettJatekok);
});

app.post('/api/jatekok', (req, res) => {
    const { nev, mufaj, ar } = req.body;
    if (!nev || isNaN(ar) || ar <= 0) return res.status(400).send("Hiba: Érvénytelen adatok!");
    if (jatekok.find(j => j.nev.toLowerCase() === nev.toLowerCase())) return res.status(400).send("Már létezik!");
    
    jatekok.push({ nev, mufaj, ar: Number(ar) });
    res.status(201).send("Siker!");
});

app.delete('/api/jatekok/:nev', (req, res) => {
    const nev = req.params.nev;
    jatekok = jatekok.filter(j => j.nev !== nev);
    res.send("Törölve!");
});

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/login.html');
});

app.listen(3000, () => console.log("Szerver fut: http://localhost:3000"));