import api from "./axios";


export const getAdminDashboard = async()=>{

 const res = await api.get(
   "/admin/dashboard"
 );

 return res.data;

};



export const getUsers = async()=>{

 const res = await api.get(
   "/admin/users"
 );

 return res.data;

};



export const changeUserRole = async(id,role)=>{

 const res = await api.put(
   `/admin/users/${id}/role`,
   {
     role
   }
 );

 return res.data;

};



export const deleteUser = async(id)=>{

 const res = await api.delete(
   `/admin/users/${id}`
 );

 return res.data;

};