const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

const db = require('./database');

// Serve static files from the current directory
app.use(express.static(__dirname));

app.get('/api/products', (req, res) => {
    db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});
app.listen(PORT, () => {
    
    console.log(`Server is running on http://localhost:${PORT}`);
});
