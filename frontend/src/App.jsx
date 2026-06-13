import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import TrainerDashboard from "./pages/TrainerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import Jobs from "./pages/Jobs";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import RoleProtectedRoute from "./components/RoleProtectedRoute";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

function Layout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Navbar />
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              <Layout>
                <Courses />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/assignments"
          element={
            <ProtectedRoute>
              <Layout>
                <Assignments />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/jobs"
          element={
            <ProtectedRoute>
              <Layout>
                <Jobs />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Layout>
                <Profile />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route path="/student-dashboard"
  element={
    <ProtectedRoute>
      <RoleProtectedRoute allowedRoles={["student"]}>
        <Layout>
          <StudentDashboard />
        </Layout>
      </RoleProtectedRoute>
    </ProtectedRoute>
  }
/>

        <Route
  path="/trainer-dashboard"
  element={
    <ProtectedRoute>
      <RoleProtectedRoute allowedRoles={["trainer"]}>
        <Layout>
          <TrainerDashboard />
        </Layout>
      </RoleProtectedRoute>
    </ProtectedRoute>
  }
/>

        <Route
  path="/admin-dashboard"
  element={
    <ProtectedRoute>
      <RoleProtectedRoute allowedRoles={["admin"]}>
        <Layout>
          <AdminDashboard />
        </Layout>
      </RoleProtectedRoute>
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;