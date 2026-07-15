import { Routes, Route } from "react-router-dom";

// Home
import Home from "../pages/home/Home";

// Auth Pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// User Pages
import Dashboard from "../pages/dashboard/Dashboard";
import Workouts from "../pages/workouts/Workouts";
import Diets from "../pages/diets/Diets";
import Water from "../pages/water/Water";
import Sleep from "../pages/sleep/Sleep";
import Calories from "../pages/calories/Calories";
import Goals from "../pages/goals/Goals";
import Notifications from "../pages/notifications/Notifications";
import Reports from "../pages/reports/Reports";
import Settings from "../pages/settings/Settings";
import Profile from "../pages/profile/Profile";
import RestDay from "../pages/restday/RestDay";
import WorkoutCalendar from "../pages/calendar/WorkoutCalendar";
import OTPVerification from "../pages/auth/OTPVerification";

// Admin
import AdminDashboard from "../pages/admin/AdminDashboard";

// Layouts
import MainLayout from "../components/layout/MainLayout";
import AuthLayout from "../components/layout/AuthLayout";

// Route Protection
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";


const AppRoutes = () => {
  return (
    <Routes>

      {/* Home Page */}
      <Route path="/" element={<Home />} />

      {/* Authentication */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<OTPVerification />} />
      </Route>

      {/* Protected User Routes */}
      <Route
        element={
          <PrivateRoute>
            <MainLayout />
          </PrivateRoute>
        }
      >
        
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workouts" element={<Workouts />} />
        <Route path="/diets" element={<Diets />} />
        <Route path="/water" element={<Water />} />
        <Route path="/sleep" element={<Sleep />} />
        <Route path="/calories" element={<Calories />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/restday" element={<RestDay />} />
        <Route path="/calendar" element={<WorkoutCalendar />} />
        
      </Route>

      {/* Protected Admin Route */}
      <Route
        element={
          <AdminRoute>
            <MainLayout />
          </AdminRoute>
        }
      >
        <Route path="/admin" element={<AdminDashboard />} />


      </Route>

      {/* 404 Page */}
      <Route
        path="*"
        element={
          <div className="flex items-center justify-center min-h-screen bg-slate-950 text-white text-3xl font-bold">
            404 - Page Not Found
          </div>
        }
      />

    </Routes>
  );
};

export default AppRoutes;