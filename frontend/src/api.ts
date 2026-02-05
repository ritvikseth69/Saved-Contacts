import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:4000/api',
});

export interface Contact {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  createdAt: string;
}

