const express = require("express");
const path = require("node:path");

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json())

let token = ""

function createRandomToken(length) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

app.get("/", (req, response) => {
    if (token && req.query.payload === token) {
        response.sendFile(path.join(__dirname, "frontend/index.html"));
    } else {
        response.sendFile(path.join(__dirname, "frontend/html/login.html"));
    }
});

app.get("/api/health", (_request, response) => {
    response.json({ status: "ok" });
});

app.get("/login", (_request, response) => {
    response.sendFile(path.join(__dirname, "/frontend/html/login.html"));
});

app.post("/api/login", (req, response) => {

    const data = req.body

    if (data.username === "admin" && data.password === "admin") {
        token = createRandomToken(20);
        response.json({ success: true, details: "Connecté", payload: token })
    } else {
        response.status(401).json({ success: false, details: "Identifiant ou mot de passe incorrect !" })
    }

});

app.use("/css", express.static(path.join(__dirname, "/frontend/css")));
app.use("/javascript", express.static(path.join(__dirname, "/frontend/javascript")));

app.listen(port, "127.0.0.1", () => {
    console.log(`Site disponible sur http://localhost:${port}`);
});
