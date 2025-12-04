import axios from "axios";
const API = "http://localhost:5000/api/admin";

export const fetchUsers = async () => {
  const { data } = await axios.get(`${API}/users`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
  return data;
};

export const fetchSubmissions = async () => {
  const { data } = await axios.get(`${API}/submissions`, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
  return data;
};