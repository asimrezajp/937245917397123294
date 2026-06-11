// orders-api — minimal HTTP service skeleton
const http = require("http");
const PORT = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  if (req.url === "/health") { res.writeHead(200); return res.end("ok"); }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ service: "orders-api", status: "running" }));
});
server.listen(PORT, () => console.log(`orders-api listening on :${PORT}`));
