const express = require("express");
const path = require("node:path");

const app = express();
const port = process.env.PORT || 8080;

app.get("/", (_request, response) => {
    response.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/health", (_request, response) => {
    response.json({ status: "ok" });
});

app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/javascript", express.static(path.join(__dirname, "javascript")));

app.listen(port, "127.0.0.1", () => {
    console.log(`Site disponible sur http://localhost:${port}`);
});
