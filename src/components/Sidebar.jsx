import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside style={{
      width: 200,
      background: "#111",
      color: "#fff",
      minHeight: "100vh",
      padding: 20
    }}>
      <h3>Menu</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>
          <Link to="/sederhana1" style={{ color: "#fff" }}>
            Sederhana 1
          </Link>
        </li>
        <li>
          <Link to="/sederhana2" style={{ color: "#fff" }}>
            Sederhana 2
          </Link>
        </li>
      </ul>
    </aside>
  );
}
