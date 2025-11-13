const http = require("http");
const port = 8000;
const server = http.createServer((req, res) => {
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Bienvenue sur la page d'accueil");
    } else if (req.url === "/about" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Bienvenue sur la page d'about");
    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Page non trouvée");
    }
    });
    server.listen(port, () => {
    console.log(
        "Le serveur est en cours d'exécution sur le port : http://localhost:" + port
    );
    });