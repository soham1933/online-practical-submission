import axios from "axios";
const API = "http://localhost:5000/api/practicals";

export const createPractical = async (payload) => {
  const { data } = await axios.post(API, payload, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}`, "Content-Type":"application/json" } });
  return data;
};

export const listPracticals = async () => {
  const { data } = await axios.get(API);
  return data;
};