const express = require("express");
const router = express.Router();
const db = require("./db");

function classificar(temperatura, qualidade_ar) {
  if (temperatura > 35 || qualidade_ar > 700) return "critico";
  if (temperatura > 28 || qualidade_ar > 400) return "alerta";
  return "normal";
}

router.post("/dados", (req, res) => {
  const { temperatura, umidade, qualidade_ar } = req.body;

  const status = classificar(temperatura, qualidade_ar);

  const sql = `
    INSERT INTO leituras (temperatura, umidade, qualidade_ar, status)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [temperatura, umidade, qualidade_ar, status], (err) => {
    if (err) return res.status(500).send(err);

    res.send({ message: "Dados salvos!", status });
  });
});

router.get("/dados", (req, res) => {
  db.query("SELECT * FROM leituras ORDER BY data DESC", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

router.get("/media", (req, res) => {
  const sql = `
    SELECT 
      AVG(temperatura) as temp_media,
      AVG(umidade) as umidade_media,
      AVG(qualidade_ar) as ar_media
    FROM leituras
    WHERE data >= NOW() - INTERVAL 1 HOUR
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }

    res.json(result[0]);
  });
});

router.get("/dados/status", (req, res) => {
  const sql = `
    SELECT status, COUNT(*) as total
    FROM leituras
    GROUP BY status
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

module.exports = router;