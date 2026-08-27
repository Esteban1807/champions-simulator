import axios from "axios";

const BASE_URL = "http://10.3.232.151:8080/api";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
});

export const obtenerEquipos = () => api.get("/equipos");

export const crearEquipo = (equipo) => api.post("/equipos", equipo);

export const obtenerPartidos = () => api.get("/partidos");

export const crearPartido = (equipoLocalId, equipoVisitanteId, fase) =>
  api.post("/partidos", { equipoLocalId, equipoVisitanteId, fase });

export const simularPartido = (partidoId) =>
  api.post(`/partidos/${partidoId}/simular`);

export const actualizarPartido = (partidoId, golesLocal, golesVisitante) =>
  api.put(`/partidos/${partidoId}`, { golesLocal, golesVisitante });

export default api;
