import axios from 'axios';
import { API_ENDPOINTS } from './config';

const API_URL = API_ENDPOINTS.packages.prefix;

export const fetchAllPackages = async () => {
  const res = await axios.get(API_ENDPOINTS.packages.list);
  return res.data;
};

export const createPackage = async (data: { title: string; description: string; course_ids: number[] }) => {
  const res = await axios.post(API_ENDPOINTS.packages.create, data);
  return res.data;
};

export const updatePackage = async (id: number, data: { title: string; description: string; course_ids: number[] }) => {
  const res = await axios.put(API_ENDPOINTS.packages.update(id), data);
  return res.data;
};

export const deletePackage = async (id: number) => {
  const res = await axios.delete(API_ENDPOINTS.packages.delete(id));
  return res.data;
};
