import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("admin@bete.com");
  const [password, setPassword] = useState("123456");
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      console.log("STATUS:", response.status);
      console.log("DATA:", data);

      if (!response.ok) {
        alert(data.message || "Login failed");
        return;
      }

      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("admin", JSON.stringify(data.admin));

      navigate("/admin");
    } catch (err) {
      console.log("FRONTEND ERROR:", err);
      alert(err.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-950 px-6">
      <form
        onSubmit={login}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-neutral-900 p-10 shadow-xl"
      >
        <h1 className="mb-2 text-center text-4xl font-bold text-white">
          BETE Admin
        </h1>

        <p className="mb-8 text-center text-white/50">
          Login to manage your website
        </p>

        <input
          className="mb-4 w-full rounded-xl border border-neutral-700 bg-neutral-800 p-4 text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="mb-6 w-full rounded-xl border border-neutral-700 bg-neutral-800 p-4 text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full rounded-xl bg-[#C9A96E] p-4 font-bold text-black">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;