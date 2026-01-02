import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Sederhana1 from "./pages/Sederhana1";
import Sederhana2 from "./pages/Sederhana2";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <main style={{ padding: 20, width: "100%" }}>
          <Routes>
            <Route path="/sederhana1" element={<Sederhana1 />} />
            <Route path="/sederhana2" element={<Sederhana2 />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
