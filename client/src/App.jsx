import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import api from "./api";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Readings from "./pages/Readings";

function App() {
  const [loggedIn, setLoggedIn] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/auth/me")
      .then(() => setLoggedIn(true))
      .catch((err) => {
        if (err.response?.status === 401) {
          setLoggedIn(false);
        } else {
          setError("Could not check your session. Please refresh the page.");
        }
      });
  }, []);

  if (error) return <p className="p-6 text-center text-red-600">{error}</p>;
  if (loggedIn === null) return <p className="p-6 text-center">Loading...</p>;

  return (
    <BrowserRouter>
      <Routes>
        {loggedIn ? (
          <Route path="/readings" element={<Readings onLogout={() => setLoggedIn(false)} />} />
        ) : (
          <>
            <Route path="/login" element={<Login onLogin={() => setLoggedIn(true)} />} />
            <Route path="/signup" element={<Signup />} />
          </>
        )}
        <Route path="*" element={<Navigate to={loggedIn ? "/readings" : "/login"} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
