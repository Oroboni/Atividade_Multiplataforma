function classificarStatus(temp, umidade, ar) {
  if (temp > 32 || temp < 10 || umidade < 30 || umidade > 80 || ar > 600) {
    return "critico";
  }

  if (
    (temp > 27 && temp <= 32) ||
    (temp >= 10 && temp < 18) ||
    (umidade >= 30 && umidade < 40) ||
    (umidade > 70 && umidade <= 80) ||
    (ar >= 300 && ar <= 600)
  ) {
    return "alerta";
  }

  // NORMAL
  return "normal";
}

module.exports = { classificarStatus };