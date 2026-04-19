import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

const API = "http://100.54.90.248:3001";

function App() {
    const [dados, setDados] = useState([]);
    const [media, setMedia] = useState({});
    const [ultimo, setUltimo] = useState(null);

    useEffect(() => {
        buscarDados();
        const interval = setInterval(buscarDados, 5000);
        return () => clearInterval(interval);
    }, []);
    const buscarDados = async () => {
        try {
            const res = await axios.get(`${API}/dados`);
            setDados(res.data);

            if (res.data.length > 0) {
                setUltimo(res.data[0]);
            }

            const mediaRes = await axios.get(`${API}/media`);
            setMedia(mediaRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "normal":
                return "success";
            case "alerta":
                return "warning";
            case "critico":
                return "danger";
            default:
                return "secondary";
        }
    };

    return (
        <div className="container mt-4">
            <h1 className="text-center mb-4">🌐 Monitoramento IoT</h1>

            {/* CARDS */}
            {ultimo && (
                <div className="row mb-4">
                    <div className="col-md-3">
                        <div className="card text-center shadow">
                            <div className="card-body">
                                <h5>🌡 Temperatura</h5>
                                <h3>{ultimo.temperatura} °C</h3>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card text-center shadow">
                            <div className="card-body">
                                <h5>💧 Umidade</h5>
                                <h3>{ultimo.umidade} %</h3>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="card text-center shadow">
                            <div className="card-body">
                                <h5>🌫 Qualidade do Ar</h5>
                                <h3>{ultimo.qualidade_ar}</h3>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="card text-center shadow">
                            <div className="card-body">
                                <h5>Status</h5>
                                <span
                                    className={`badge bg-${getStatusColor(
                                        ultimo.status
                                    )} p-2`}
                                    {ultimo.status}
                </span>
                        </div>
                    </div>
                </div>
        </div>
    )
}

{/* MÉDIAS */ }
<div className="row mb-4">
    <div className="col-md-4">
        <div className="card shadow text-center">
            <div className="card-body">
                <h6>Média Temp (1h)</h6>
                <h3>{Number(media.temp_media || 0).toFixed(1)} °C</h3>
            </div>
        </div>
    </div>

    <div className="col-md-4">
        <div className="card shadow text-center">
            <div className="card-body">
                <h6>Média Umidade</h6>
                <h3>{Number(media.umidade_media || 0).toFixed(1)} %</h3>
            </div>
        </div>
    </div>

    <div className="col-md-4">
        <div className="card shadow text-center">
            <div className="card-body">
                <h6>Média Umidade</h6>
                <h3>{Number(media.umidade_media || 0).toFixed(1)} %</h3>
            </div>
        </div>
    </div>

    <div className="col-md-4">
        <div className="card shadow text-center">
            <div className="card-body">
                <h6>Média Ar</h6>
                <h3>{Number(media.ar_media || 0).toFixed(0)}</h3>
            </div>
        </div>
    </div>
</div>

{/* GRÁFICOS */ }
      <div className="card mb-4 shadow">
        <div className="card-body">
          <h5>Temperatura</h5>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dados}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="data" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="temperatura" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card mb-4 shadow">
        <div className="card-body">
          <h5>Umidade</h5>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dados}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="data" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="umidade" />
            </LineChart>
          </ResponsiveContainer>
        </div>
    </div>

    <div className="card mb-4 shadow">
        <div className="card-body">
          <h5>Qualidade do Ar</h5>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dados}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="data" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="qualidade_ar" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div >
  );
}

export default App;