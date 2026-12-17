const http = require("http");

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.url === "/" || req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({
      service: "GAME OF ROOMS — THE NEWS LEGENDS",
      status: "online",
      version: "0.1.0",
      note: "API de test : aucun streaming de jeu n'est encore connecté."
    }));
  }

  if (req.url === "/sessions" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({
      sessions: [],
      message: "La gestion réelle des sessions sera ajoutée dans une prochaine version."
    }));
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Route non trouvée" }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`GAME OF ROOMS API démarrée sur le port ${PORT}`);
});
