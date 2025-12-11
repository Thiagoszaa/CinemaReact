import { BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import Filmes from "./pages/Filmes";
import Salas from "./pages/Salas";
import Sessoes from "./pages/Sessoes";
import Vendas from "./pages/Vendas";

export default function App() {
    return (
        <BrowserRouter>
            <div className="container mt-4">
                <Routes>
                    <Route path="/home" element={<Home />} />
                    <Route path="/filmes" element={<Filmes />} />
                    <Route path="/salas" element={<Salas />} />
                    <Route path="/sessoes" element={<Sessoes />} />
                    <Route path="/vendas" element={<Vendas />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}
