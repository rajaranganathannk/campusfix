import { useEffect, useState } from "react";
import { apiRequest } from "./api.js";
import AuthPage from "./pages/AuthPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("campusfix_token");
    if (!token) {
      setChecking(false);
      return;
    }
    apiRequest("/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem("campusfix_token"))
      .finally(() => setChecking(false));
  }, []);

  function handleLogout() {
    localStorage.removeItem("campusfix_token");
    setUser(null);
  }

  if (checking) {
    return <p className="muted" style={{ padding: "2rem" }}>Loading CampusFix...</p>;
  }

  return user ? (
    <DashboardPage user={user} onLogout={handleLogout} />
  ) : (
    <AuthPage onAuth={setUser} />
  );
}