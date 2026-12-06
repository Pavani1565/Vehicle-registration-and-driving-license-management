import axios from 'axios';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:4000/api'});
api.interceptors.request.use(c=>{const token=sessionStorage.getItem('vrlms_token');if(token)c.headers.Authorization=`Bearer ${token}`;return c;});
api.interceptors.response.use(r=>r,e=>{if(e.response?.status===401){sessionStorage.removeItem('vrlms_token');sessionStorage.removeItem('vrlms_user');}return Promise.reject(e);});
export const messageOf=(e:unknown)=>axios.isAxiosError(e)?e.response?.data?.message||e.message:'Something went wrong';
