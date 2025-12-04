import axios from "axios";
const API = "http://localhost:5000/api/auth";

export const login = async (email, password) => {
  try {
    const { data } = await axios.post(`${API}/login`, { email, password });
    return data;
  } catch (err) {
    return { success: false, message: err?.response?.data?.message || err.message };
  }
};

export const adminLogin = async (email, password) => {
  try {
    const { data } = await axios.post(`${API}/admin-login`, { email, password });
    return data;
  } catch (err) {
    return { success: false, message: err?.response?.data?.message || err.message };
  }
};