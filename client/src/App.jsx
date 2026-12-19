import { useState } from "react";
import "./App.css";
import { Adminpage } from "./component/Adminpage";
import { Footer } from "./component/Footer";
import { Hero } from "./component/Hero";
import { Navbar } from "./component/Navbar";
import { PasswordModal } from "./component/PasswordModal";
import { loginAPI } from "./api/axios";

const getSavedRole = () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return localStorage.getItem("token") && user?.role ? user.role : "";
  } catch {
    return "";
  }
};

function App() {
  const [showModal, setShowModal] = useState(false);
  const [authError, setAuthError] = useState("");
  const [role, setRole] = useState(getSavedRole);

  const handleLogin = async (email, password) => {
    try {
      const data = await loginAPI(email, password);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setRole(data.user.role);
      setShowModal(false);
      setAuthError("");
    } catch (error) {
      setAuthError(
        error.response?.data?.message || "Login failed, please try again",
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setRole("");
    setShowModal(false);
  };

  return (
    <>
      <div className="wrapper">
        <Navbar onAdminClick={() => setShowModal(true)} />
        {showModal && (
          <PasswordModal
            onSuccess={handleLogin}
            onClose={() => setShowModal(false)}
            onError={authError}
          />
        )}

        {role ? (
          <Adminpage onLogout={handleLogout} isDemo={role === "demo"} />
        ) : (
          <Hero />
        )}

        <Footer />
      </div>
    </>
  );
}

export default App;
