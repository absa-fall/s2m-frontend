import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Optique from "./pages/Optique";
import Design from "./pages/Design";
import Prestige from "./pages/Prestige";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/optique" element={<Optique />} />
        <Route path="/design" element={<Design />} />
        <Route path="/prestige" element={<Prestige />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}