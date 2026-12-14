import { useState } from "react";
import api from "../api";

function Readings({ onLogout }) {
  const [error, setError] = useState("");

  async function handleLogout() {
    try {
      await api.post("/auth/logout");
      onLogout();
    } catch {
      setError("Could not log out. Please try again.");
    }
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Sweety Glucose Tracker</h1>
        <button onClick={handleLogout} className="cursor-pointer font-medium text-teal-700">
          Log out
        </button>
      </header>
      {error && <p role="alert" className="mt-4 text-red-600">{error}</p>}
      <h2 className="mt-10 text-2xl font-semibold">My readings</h2>
    </main>
  );
}

export default Readings;
