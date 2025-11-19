const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    fs.readFile('message.txt', 'utf8', (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/html' });
            res.end('<h1>Erreur serveur</h1>');
        return;
        }

        const html = `
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <title>Mon serveur Node.js</title>
        </head>
        <body>
            <h1>Bienvenue sur mon serveur Node.js</h1>
            <p>${data}</p>
            <footer>Créé avec Node.js - ${new Date().getFullYear()}</footer>
        </body>
        </html>
        `;

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
        });
    });

server.listen(8000, () => {
    console.log('Serveur en écoute sur http://localhost:8000');
});