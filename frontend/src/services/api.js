import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost/edushare/backend/"
});

export default API;