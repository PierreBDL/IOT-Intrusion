const express = require("express");
const path = require("node:path");

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json())

app.get("/", (_request, response) => {
    response.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/health", (_request, response) => {
    response.json({ status: "ok" });
});

app.get("/login", (_request, response) => {
    response.sendFile(path.join(__dirname, "/html/login.html"));
});

app.post("/api/login", (req, response) => {

    const data = req.body

    if (data.username === "admin" && data.password === "admin") {
        response.json({ success: true, details: "Connecté" })
    } else {
        response.status(401).json({ success: false, details: "Identifiant ou mot de passe incorrect !" })
    }

});

app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/javascript", express.static(path.join(__dirname, "javascript")));

app.listen(port, "127.0.0.1", () => {
    console.log(`Site disponible sur http://localhost:${port}`);
});
