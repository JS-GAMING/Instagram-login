const http = require("http");

const server = http.createServer((req, res) => {
  let data = "";

  req.on("data", chunk => {
    data += chunk;
  });

  req.on("end", () => {
    console.log("RECEIVED:", data);
    res.end("OK");
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
