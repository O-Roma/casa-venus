import { NavLink, Route, Routes } from "react-router-dom";
import { Events } from "./routes/Events";
import { Home } from "./routes/Home";
import { Productions } from "./routes/Productions";

export default function App() {
  return (
    <div className="wrap">
      <nav className="nav">
        <NavLink to="/" end className="btn ghost">
          Casa Venus
        </NavLink>
        <NavLink to="/eventos" className="btn ghost">
          Eventos
        </NavLink>
        <NavLink to="/producciones" className="btn ghost">
          Producciones
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eventos" element={<Events />} />
        <Route path="/producciones" element={<Productions />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}
