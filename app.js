const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

const cards = [
    { name: "Visa Card", balance: 1200 },
    { name: "Master Card", balance: 850 },
    { name: "Transport Card", balance: 40 }
];

const history = [
    { shop: "McDonalds", amount: 12 },
    { shop: "MRT", amount: 2 },
    { shop: "7-Eleven", amount: 6 }
];

app.get("/", (req, res) => {
    res.render("login");
});

app.get("/home", (req, res) => {
    res.render("home", { cards });
});

app.get("/payment", (req, res) => {
    res.render("payment", { cards });
});

app.get("/pockets", (req, res) => {
    res.render("pockets", { cards });
});

app.get("/transport", (req, res) => {
    res.render("transport");
});

app.get("/settings", (req, res) => {
    res.render("settings");
});

app.get("/recent", (req, res) => {
    res.render("recent", { history });
});

app.listen(3000, () => {
    console.log("Server Running");
});