import axios from 'axios';
import { API_ENDPOINTS } from './config';

const API_URL = API_ENDPOINTS.news.prefix;

export const fetchAllNews = async () => {
  const res = await axios.get(API_ENDPOINTS.news.list);
  return res.data;
};

export const fetchNewsDetail = async (id: number) => {
  const res = await axios.get(API_ENDPOINTS.news.detail(id));
  return res.data;
};


export const createNews = async (data: any) => {
  const res = await axios.post(API_ENDPOINTS.news.create, data);
  return res.data;
};


export const updateNews = async (id: number, data: any) => {
  const res = await axios.put(API_ENDPOINTS.news.update(id), data);
  return res.data;
};


export const deleteNews = async (id: number) => {
  const res = await axios.delete(API_ENDPOINTS.news.delete(id));
  return res.data;
};
