const express = require("express");
const cors = require("cors");
const db = require("./db");
const { classificarStatus } = require("./rules");
const routes = require("./routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", routes);

app.post("/dados", (req, res) => {
  const { temperatura, umidade, qualidade_ar } = req.body;
  const status = classificarStatus(temperatura, umidade, qualidade_ar);

  const sql = `
    INSERT INTO leituras (temperatura, umidade, qualidade_ar, status)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [temperatura, umidade, qualidade_ar, status], (err) => {
    if (err) {
      console.error("Erro no SQL:", err);
      return res.status(500).json(err);
    }
    res.json({ message: "Dados salvos!", status });
  });
});

const PORT = 3001;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});