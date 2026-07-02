import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Admin/Dashboard";
import Home from "./pages/Home";
import Login from "./pages/Admin/Login";
import Products from "./pages/Admin/Products";
import { useEffect, useState } from "react";
import { translations } from "./data/translations";

function App() {
  const [language, setLanguage] = useState("he");

  useEffect(() => {
    document.documentElement.dir = translations[language].dir;
    document.documentElement.lang = language;
  }, [language]);

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            <Home
              language={language}
              setLanguage={setLanguage}
            />
          }
        />
        <Route path="/admin/products" element={<Products />} />

        <Route
          path="/admin-login"
          element={<Login />}
        />
        <Route
          path="/admin"
          element={<Dashboard />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;