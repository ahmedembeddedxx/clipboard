const express = require("express");
const app = express();

app.use(express.text({ limit: "50kb" }));

let BIN = ""; // <-- THE ONE AND ONLY BIN

app.post("/put", (req, res) => {
    BIN = req.body || "";
    res.send("OK");
});

app.get("/get", (req, res) => {
    res.send(BIN);
});

app.listen(3000, () =>
    console.log("CodeCleaner running on http://localhost:3000")
);
