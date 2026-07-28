const express = require("express");
const app = express();
app.set("view engine","ejs");
const db = {
    cursos:[
       { nome:"HTML", horas:"20h"},
       {nome: "CSS", horas:"15h"},
       {nome: "JavaScript", horas:"30h"}
    ],
    certificados:[
        {titulo:"Curso de HTML", ano: 2025},
        {titulo: "Curso de JavaScript", ano: 2025}
    ]
};
app.get("/", (req, res)=>{
    res.render("portfolio", {dados: db});
    });
    app.listen(3000);