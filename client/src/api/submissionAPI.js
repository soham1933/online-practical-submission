import axios from "axios";
const API = "http://localhost:5000/api/submissions";

export const uploadSubmission = async (formData) => {
  const { data } = await axios.post(`${API}/upload`, formData, { headers: { "Content-Type": "multipart/form-data" } });
  return data;
};

export const listSubmissions = async () => {
  const { data } = await axios.get(API);
  return data;
};