import axios from 'axios';

// ⚠️ Si usas Expo Go en tu celular, reemplaza 'localhost' por tu IP local
const API_BASE = 'http://localhost:3000';

export default axios.create({
  baseURL: API_BASE,
  timeout: 5000,
});
