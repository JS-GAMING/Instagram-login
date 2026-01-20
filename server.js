const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

  if (req.method === "POST") {
    let data = "";

    req.on("data", chunk => {
      data += chunk;
    });

    req.on("end", () => {
      console.log("RECEIVED:", data);
      res.end("OK");
    });

  } else {
    res.end("Server is running");
  }

});

server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});