import axios from 'axios';

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/characters/dashboard`;

export const DashboardAPI = {
  async getSummary() {
    const res = await axios.get(`${API_URL}/summary`);
    return res.data;
  },
  async getByClass() {
    const res = await axios.get(`${API_URL}/by-class`);
    return res.data;
  },
  async getTop() {
    const res = await axios.get(`${API_URL}/top`);
    return res.data;
  },
  async getCreatedOverTime() {
    const res = await axios.get(`${API_URL}/created-over-time`);
    return res.data;
  },
};
