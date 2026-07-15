import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import AdminStats from "../../components/admin/AdminStats";
import UsersTable from "../../components/admin/UsersTable";

import {
  getAdminDashboard,
  getUsers,
  changeUserRole,
  deleteUser,
} from "../../api/adminApi";


const AdminDashboard = () => {

  const navigate = useNavigate();


  const [stats,setStats] = useState({});
  const [users,setUsers] = useState([]);
  const [loading,setLoading] = useState(true);



  useEffect(()=>{


    const role = localStorage.getItem("role");


    if(role !== "admin"){

      toast.error("Access Denied");

      navigate("/");

      return;

    }


    loadData();


  },[]);



  const loadData = async()=>{


    try{


      setLoading(true);


      const dashboard = await getAdminDashboard();

      const usersResponse = await getUsers();



      console.log(
        "ADMIN DASHBOARD",
        dashboard
      );


      console.log(
        "USERS",
        usersResponse
      );



      setStats(
        dashboard.data || dashboard
      );



      setUsers(

        usersResponse.users ||
        usersResponse.data ||
        []

      );



    }
    catch(err){


      console.log(
        "ADMIN ERROR",
        err
      );


      if(err.response?.status===403){

        toast.error("Admin permission required");

        navigate("/");

      }
      else{

        toast.error(
          err.response?.data?.message ||
          "Unable to load admin data"
        );

      }


    }
    finally{

      setLoading(false);

    }


  };





  const handleRole = async(id,role)=>{

    try{

      await changeUserRole(id,role);

      toast.success(
        "Role Updated"
      );

      loadData();


    }
    catch(err){

      toast.error(
        err.response?.data?.message ||
        "Unable to update role"
      );

    }

  };





  const handleDelete = async(id)=>{


    try{

      await deleteUser(id);

      toast.success(
        "User Deleted"
      );

      loadData();


    }
    catch(err){


      toast.error(
        err.response?.data?.message ||
        "Unable to delete user"
      );


    }


  };





  if(loading){

    return(

      <div className="p-8 text-white">

        Loading Admin Dashboard...

      </div>

    );

  }





  return(

    <div className="p-8">


      <h1 className="
      text-4xl
      font-bold
      text-white
      mb-8
      ">
        Admin Dashboard
      </h1>



      <div className="
      grid
      md:grid-cols-3
      gap-6
      mb-10
      ">


      <AdminStats
      title="Users"
      value={stats.totalUsers || 0}
      />


      <AdminStats
      title="Workouts"
      value={stats.totalWorkouts || 0}
      />


      <AdminStats
      title="Goals"
      value={stats.totalGoals || 0}
      />



      </div>




      <UsersTable

      users={users}

      onRole={handleRole}

      onDelete={handleDelete}

      />


    </div>

  );

};


export default AdminDashboard;