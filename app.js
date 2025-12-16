const express = require("express");
const app = express();
const path = require("path");
const fs = require('fs');

app.set("view engine" , "ejs"); 
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({extended : true}));

app.get("/" , (req , res) => {
    res.send("hello");
});

app.get("/create" , (req , res) => {

    const today = new Date();

const day = String(today.getDate()).padStart(2, '0');
const month = String(today.getMonth() + 1).padStart(2, '0'); // Months start from 0
const year = today.getFullYear();

const formattedDate = `${day}-${month}-${year}`;
console.log(formattedDate);

const fn = `${day}-${month}-${year}.txt`;

    fs.writeFile(fn , " dal - bhat" , function (err) {
        if (err) return res.send ("something wentt wrong");
    })
});

app.listen(3000);