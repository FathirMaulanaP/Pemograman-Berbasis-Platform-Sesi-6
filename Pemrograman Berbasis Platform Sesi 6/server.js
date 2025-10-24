const http = require("http");

const data = [
  { name: "John", country: "USA" },
  { name: "Alice", country: "UK" },
  { name: "Budi", country: "Indonesia" },
  { name: "Siti", country: "Indonesia" },
];

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });

  if (req.url === "/") {
    res.end(JSON.stringify(data));
  } else if (req.url === "/country") {
    const grouped = {};
    data.forEach(item => {
      if (!grouped[item.country]) grouped[item.country] = [];
      grouped[item.country].push(item);
    });
    res.end(JSON.stringify(grouped));
  } else if (req.url === "/name") {
    const names = data.map(item => item.name);
    res.end(JSON.stringify(names));
  } else {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end("Bad Request");
  }
});

server.listen(8000, () => {
  console.log("Server running at http://localhost:8000/");
});