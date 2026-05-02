import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";


function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
           
          <Route path="/" element={<Navigate to="/login" replace />} />

           
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
           
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          

           
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>

        <Toaster position="top-right" toastOptions={{
          duration: 3500,
          style: {
            borderRadius: "12px",
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
            fontWeight: "500",
          },
        }} />

        
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
