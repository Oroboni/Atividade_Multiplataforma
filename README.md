# 🚀 Projeto IoT Completo – Monitoramento Ambiental

## 📌 Descrição
Este projeto implementa uma solução *end-to-end* de Internet das Coisas (IoT), transformando dados brutos coletados por sensores em informação útil. A aplicação coleta dados de **temperatura, umidade e qualidade do ar**, processa essas informações com regras de negócio e exibe tudo em um dashboard interativo.

---

## 🎯 Objetivo
Desenvolver uma infraestrutura completa que:
* Recebe dados de um dispositivo **ESP32**.
* Processa as informações via **Node-RED**.
* Armazena dados em banco relacional **MySQL**.
* Disponibiliza o consumo via **API REST (Node.js)**.
* Visualiza os indicadores em um **Dashboard React**.

---

## 🏗️ Arquitetura e Fluxo de Dados
A sequência de processamento segue o caminho:
**ESP32 → MQTT → Node-RED → API Node.js → MySQL → Frontend React**

1.  **Coleta:** O ESP32 lê os sensores ambientais.
2.  **Transmissão:** Dados enviados via protocolo MQTT (Mosquitto).
3.  **Orquestração:** Node-RED filtra e encaminha para o backend.
4.  **Persistência:** API Node.js valida e salva no MySQL.
5.  **Visualização:** Frontend consome a API e gera gráficos em tempo real.

---

## 🛠️ Tecnologias Utilizadas

| Camada | Tecnologias |
| :--- | :--- |
| **IoT** | ESP32, Protocolo MQTT, Node-RED |
| **Backend** | Node.js, Express, MySQL2 |
| **Frontend** | React, Axios, Chart.js, Bootstrap |
| **Infra** | AWS EC2, Docker |

---

## 📊 Regras de Negócio Implementadas

### 1. 📈 Cálculo de Média
O sistema realiza o cálculo médio de Temperatura, Umidade e Qualidade do ar.

### 2. 🚨 Classificação de Status
Os dados são classificados automaticamente de acordo com os seguintes critérios:

| Condição | Status | Sinalização |
| :--- | :--- | :--- |
| Temperatura > 30°C | 🔴 Crítico | Perigo térmico |
| Umidade < 30% | 🟡 Alerta | Ar seco |
| Qualidade do ar ruim | 🔴 Crítico | Poluição elevada |
| Caso contrário | 🟢 Normal | Condições ideais |

---

## 🗄️ Banco de Dados
**Tabela:** `leituras`

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | int (PK) | Identificador único |
| `temperatura` | float | Valor da temperatura |
| `umidade` | float | Valor da umidade |
| `qualidade_ar` | int | Índice de qualidade |
| `status` | varchar | Classificação (Normal/Alerta/Crítico) |
| `data` | timestamp | Data e hora do registro |

---

## 🔌 API Endpoints
* `GET /dados` - Retorna o histórico de leituras.
* `GET /media` - Retorna a média de todos os sensores.
* `POST /dados` - Endpoint de inserção (usado pelo Node-RED).

---

## ⚙️ Como Executar o projeto

### 🔹 1. Banco de Dados & Node-RED (Docker)
```bash
# Subir MySQL
docker run -d --name mysql -e MYSQL_ROOT_PASSWORD=1234 -p 3306:3306 mysql:8.0

# Subir Node-RED
docker run -d -p 80:1880 --name nodered nodered/node-red

# 2. Backend (Server)
cd Server
npm install
node server.js

# 3. Frontend (Dashboard)
cd frontend
npm install
npm start

# 🌐 Acesso
Frontend: http://IP_Publico:3000
Backend: http://IP_Publico:3001
Node-RED: http://IP_Publico:1880
