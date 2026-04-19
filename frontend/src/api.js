import axios from "axios";

const api = axios.create({
  baseURL: "http://3.230.155.255:3001"
});

export default api;
