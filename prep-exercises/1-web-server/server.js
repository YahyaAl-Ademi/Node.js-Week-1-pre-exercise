/**
 * Exercise 3: Create an HTTP web server
 */

const http = require("http");
const fs = require("fs").promises;
const path = require("path");

//create a server
let server = http.createServer(async (req, res) => {
  try {
    if (req.url === "/") {
      const filePath = path.join(__dirname, "index.html");
      const data = await fs.readFile(filePath, "utf-8");
      res.setHeader("Content-Type", "text/html");
      res.end(data);
    } else if (req.url === "/index.js") {
      const filePath = path.join(__dirname, "index.js");
      const data = await fs.readFile(filePath, "utf-8");
      res.setHeader("Content-Type", "text/javascript");
      res.end(data);
    } else if (req.url === "/style.css") {
      const filePath = path.join(__dirname, "style.css");
      const data = await fs.readFile(filePath, "utf-8");
      res.setHeader("Content-Type", "text/css");
      res.end(data);
    } else {
      res.statusCode = 404;
      res.end(`not Found`);
    }
  } catch (err) {
    res.statusCode = 500;
    res.end("Error loading file");
  }
});

const PORT = 3000;
server.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
); // The server starts to listen on port 3000
