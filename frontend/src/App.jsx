import { useState, useEffect } from "react";
import FormLogin from "./assets/components/organisms/FormLogin.jsx";
import FormRegister from "./assets/components/organisms/FormRegister.jsx";
import TodoListDashboard from "./assets/components/TodoList/TodoListDashboard.jsx"; 
import "./index.css";

export default function App() {
  // 1. Deklarasikan state untuk status login di sini
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState("login");

  // 2. Fungsi Login

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setIsLoggedIn(true);
    }
  }, []);
  const handleLogin = async (usernameDiterima, passwordDiterima) => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: usernameDiterima,
          password: passwordDiterima,
        }),
      });

      const data = await response.json();
      console.log("Respon dari backend", data);

      if (response.ok && data.token) {
        localStorage.setItem("token", data.token);
        setIsLoggedIn(true);
      } else {
        alert(data.message || "Login Gagal");
      }
    } catch (error) {
      console.error("Koneksi ke server gagal:", error);
    }
  };

  // 3. Fungsi Logout

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  const hadleRegister = async (usernameDiterima, passwordDiterima, confirmPasswordDiterima) =>{
    try {
      const response =await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: usernameDiterima,
          password: passwordDiterima,
          confirmPassword: confirmPasswordDiterima
        })
      })
      const data = await response.json()
      console.log("Respon dari backend", data)

      if (response.ok && data.success) {
        alert("Registrasi berhasil! Silakan login.");
        setPage("login");
      } else {
        alert(data.message || "Registrasi Gagal");
      }

    }catch (error) {
      console.error("Koneksi ke server gagal:", error);
    }
  }
  
  if (isLoggedIn) {
    return <TodoListDashboard onLogout={handleLogout} />;
  }

  return (
    <div
      style={{ padding: "20px" }}
      className="min-h-screen flex items-center justify-center bg-gray-100"
    >
      {page === "login" ? (
        <FormLogin onLogin={handleLogin} onSwitch={() => setPage("register")} />
      ) : (
        <FormRegister
          onRegister={hadleRegister}
          onSwitch={() => setPage("login")}
        />
      )}
    </div>
  );
}
