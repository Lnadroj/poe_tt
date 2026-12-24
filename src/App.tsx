import { Navigate, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Trade from "./pages/Trade";
import Modifiers from "./pages/Modifiers";
import Farms from "./pages/Farms";
import Selling from "./pages/Selling";

export default function App() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trade" element={<Trade />} />
          <Route path="/modifiers" element={<Modifiers />} />
          <Route path="/farms" element={<Farms />} />
          <Route path="/selling" element={<Selling />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
