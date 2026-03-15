import axios from "axios";

export const claimApi = axios.create({
  baseURL: "http://localhost:3001/api",
});

export const auditApi = axios.create({
  baseURL: "http://localhost:3002/api",
});

export const notificationApi = axios.create({
  baseURL: "http://localhost:3003/api",
});
