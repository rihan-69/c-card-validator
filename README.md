# C-Powered Credit Card Validator

A full-stack web application that uses a backend Node.js server to pipe data into a compiled C program (Luhn's algorithm) for credit card validation. The results are logged in a local SQLite database.

## How to Run
1. Install Dependencies: `npm install`
2. Compile the C Program: `gcc validator.c -o validator`
3. Start the Server: `node server.js`
4. Open your browser and navigate to `http://localhost:3000`
