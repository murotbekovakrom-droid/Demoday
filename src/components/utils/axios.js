 import axios from "axios";
const instance = axios.create({
  baseURL: 'https://69945f5dfade7a9ec0f532f8.mockapi.io',
  headers: {'Content-Type': 'application/json'},
});
export default instance