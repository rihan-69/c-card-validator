const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const { exec } = require('child_process'); // This lets Node run terminal commands

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

// Initialize SQLite Database
const db = new sqlite3.Database('./cards.db', (err) => {
    if (err) console.error(err.message);
    console.log('Connected to the SQLite database.');
});

// Create table for results
db.run(`CREATE TABLE IF NOT EXISTS validations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    masked_card TEXT,
    card_type TEXT,
    is_valid BOOLEAN,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

app.post('/validate', (req, res) => {
    const cardNumber = req.body.cardNumber;

    // Security Check: Ensure the input is ONLY numbers. 
    // This prevents someone from sending a malicious terminal command.
    if (!cardNumber || !/^\d+$/.test(cardNumber)) {
        return res.status(400).json({ error: "Please provide a valid numeric string." });
    }

    // Run your C executable. We use "echo" to pipe the number into the C program's "scanf"
    exec(`echo ${cardNumber} | ./validator`, (error, stdout, stderr) => {
        if (error) {
            console.error(`Execution error: ${error}`);
            return res.status(500).json({ error: "Server failed to run C program." });
        }

        // Clean up the output from C (remove the \n at the end)
        const type = stdout.trim(); 
        const isValid = (type !== "INVALID");

        // Mask the card number for database storage
        const maskedCard = "*".repeat(cardNumber.length - 4) + cardNumber.slice(-4);

        // Save to Database
        const query = `INSERT INTO validations (masked_card, card_type, is_valid) VALUES (?, ?, ?)`;
        db.run(query, [maskedCard, type, isValid], function(err) {
            if (err) {
                console.error(err.message);
                return res.status(500).json({ error: "Database error" });
            }
            // Send the result back to the frontend
            res.json({
                message: "Validation complete",
                isValid: isValid,
                type: type,
                db_id: this.lastID
            });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
