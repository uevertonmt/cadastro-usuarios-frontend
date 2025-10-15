//importar o axios
import axios from "axios";
//criar uma instancia do axios
const api = axios.create({
  baseURL: "http://localhost:3000",
});
export default api;
