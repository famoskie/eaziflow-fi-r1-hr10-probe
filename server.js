const http = require("http");

const startedAt = new Date().toISOString();
const port = Number(process.env.PORT || 10000);

const server = http.createServer((req, res) => {
  const body = JSON.stringify({ ok: true, path: req.url, startedAt });
  res.writeHead(200, { "content-type": "application/json" });
  res.end(body);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`probe-started port=${port} startedAt=${startedAt} pid=${process.pid}`);
});

process.on("SIGTERM", () => {
  console.log("probe-sigterm");
  server.close(() => process.exit(0));
});
