import React, { useState, useEffect } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

interface Poltrona {
    numero: number;
    reservada: boolean;
}

interface Sala {
    id: number;
    numero: number;
    capacidade: number;
    poltronas: Poltrona[];
}

export default function Salas() {
    const [salas, setSalas] = useState<Sala[]>([]);
    const [numeroSala, setNumeroSala] = useState("");
    const [capacidade, setCapacidade] = useState("");
    const [selecionadas, setSelecionadas] = useState<number[]>([]);
    const [salaAtual, setSalaAtual] = useState<Sala | null>(null);

    //  CARREGAR SALAS DO BACKEND
    useEffect(() => {
        fetch("http://localhost:3001/salas")
            .then((res) => res.json())
            .then((data) => setSalas(data))
            .catch(() => console.error("Erro ao carregar salas"));
    }, []);

    //  POST — Cadastrar Sala
    const cadastrarSala = async () => {
        if (!numeroSala || !capacidade) return;

        const novaSala: Sala = {
            id: Date.now(),
            numero: Number(numeroSala),
            capacidade: Number(capacidade),
            poltronas: Array.from({ length: Number(capacidade) }, (_, i) => ({
                numero: i + 1,
                reservada: false,
            })),
        };

        try {
            await fetch("http://localhost:3001/salas", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novaSala),
            });

            setSalas([...salas, novaSala]);
            setNumeroSala("");
            setCapacidade("");
        } catch {
            alert(" Erro ao salvar sala no servidor!");
        }
    };

    //  PUT — Atualizar Sala (reservas)
    const atualizarSala = async (salaAtualizada: Sala) => {
        try {
            await fetch(`http://localhost:3001/salas/${salaAtualizada.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(salaAtualizada),
            });

            setSalas(
                salas.map((s) => (s.id === salaAtualizada.id ? salaAtualizada : s))
            );
        } catch {
            alert(" Erro ao atualizar reserva!");
        }
    };

    //  Reservar poltronas
    const confirmarReserva = async () => {
        if (!salaAtual || selecionadas.length === 0) return;

        const atualizada: Sala = {
            ...salaAtual,
            poltronas: salaAtual.poltronas.map((p) =>
                selecionadas.includes(p.numero)
                    ? { ...p, reservada: true }
                    : p
            ),
        };

        await atualizarSala(atualizada);

        setSalaAtual(null);
        setSelecionadas([]);
        alert(" Poltronas reservadas com sucesso!");
    };

    //  DELETE — Remover Sala
    const removerSala = async (id: number) => {
        if (!window.confirm("Tem certeza que deseja remover esta sala?"))
            return;

        try {
            await fetch(`http://localhost:3001/salas/${id}`, {
                method: "DELETE",
            });

            setSalas(salas.filter((s) => s.id !== id));
        } catch {
            alert("❌ Erro ao remover sala!");
        }
    };

    // Funções auxiliares
    const selecionarPoltrona = (numero: number) => {
        if (selecionadas.includes(numero)) {
            setSelecionadas(selecionadas.filter((n) => n !== numero));
        } else {
            setSelecionadas([...selecionadas, numero]);
        }
    };

    const capacidadeLivre = (sala: Sala) =>
        sala.poltronas.filter((p) => !p.reservada).length;

    return (
        <div
            style={{
                backgroundImage:
                    "linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.75)), url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh",
                height: "100vh",
                width: "100vw",
                padding: "40px 0",
                position: "fixed",
                top: 0,
                left: 0,
                margin: 0,
                overflow: "auto",
            }}
        >
            <div className="container" style={{ position: "relative", zIndex: 2 }}>

                {/* Título */}
                <div className="text-center mb-5">
                    <h1 className="text-white fw-bold">🎦 Gerenciamento de Salas</h1>
                    <p className="text-white-50">
                        Configure e gerencie as salas do cinema
                    </p>
                </div>

                {/* Card Cadastro */}
                <div
                    className="card border-0 shadow-lg mb-4"
                    style={{
                        backgroundColor: "rgba(20, 20, 20, 0.9)",
                        borderRadius: "15px",
                    }}
                >
                    <div className="card-body p-4">
                        <h4 className="text-white mb-4">
                            <i className="bi bi-door-open me-2"></i> Nova Sala
                        </h4>

                        <div className="row g-3">
                            <div className="col-md-4">
                                <input
                                    type="number"
                                    className="form-control form-control-lg"
                                    placeholder="Número da sala"
                                    value={numeroSala}
                                    onChange={(e) => setNumeroSala(e.target.value)}
                                />
                            </div>

                            <div className="col-md-4">
                                <input
                                    type="number"
                                    className="form-control form-control-lg"
                                    placeholder="Capacidade"
                                    value={capacidade}
                                    onChange={(e) => setCapacidade(e.target.value)}
                                />
                            </div>

                            <div className="col-md-4 d-flex align-items-end">
                                <button
                                    className="btn btn-primary btn-lg w-100"
                                    onClick={cadastrarSala}
                                >
                                    <i className="bi bi-plus-circle me-2"></i>
                                    Cadastrar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Lista de Salas */}
                <h4 className="text-white mb-3">
                    <i className="bi bi-list-ul me-2"></i> Salas Cadastradas
                </h4>

                {salas.map((sala) => (
                    <div
                        key={sala.id}
                        className="card border-0 shadow-lg mb-4"
                        style={{
                            backgroundColor: "rgba(20, 20, 20, 0.9)",
                            borderRadius: "15px",
                        }}
                    >
                        <div className="card-body p-4">

                            {/* Cabeçalho */}
                            <div className="d-flex justify-content-between mb-4">
                                <div>
                                    <h5 className="text-white">Sala {sala.numero}</h5>
                                    <span className="badge bg-secondary me-2">
                                        {sala.capacidade} lugares
                                    </span>
                                    <span className="badge bg-success me-2">
                                        {capacidadeLivre(sala)} livres
                                    </span>
                                    <span className="badge bg-danger">
                                        {sala.capacidade - capacidadeLivre(sala)} ocupados
                                    </span>
                                </div>

                                <button
                                    className="btn btn-danger"
                                    onClick={() => removerSala(sala.id)}
                                >
                                    <i className="bi bi-trash"></i>
                                </button>
                            </div>

                            {/* Poltronas */}
                            <div className="d-flex flex-wrap gap-2 mb-3">
                                {sala.poltronas.map((p) => (
                                    <button
                                        key={p.numero}
                                        className={`btn ${
                                            p.reservada
                                                ? "btn-danger"
                                                : selecionadas.includes(p.numero) &&
                                                salaAtual?.id === sala.id
                                                    ? "btn-warning"
                                                    : "btn-success"
                                        }`}
                                        style={{ width: "50px", height: "50px" }}
                                        disabled={p.reservada}
                                        onClick={() => {
                                            setSalaAtual(sala);
                                            if (!p.reservada)
                                                selecionarPoltrona(p.numero);
                                        }}
                                    >
                                        {p.numero}
                                    </button>
                                ))}
                            </div>

                            {/* Confirmar */}
                            {salaAtual?.id === sala.id &&
                                selecionadas.length > 0 && (
                                    <button
                                        className="btn btn-success w-100"
                                        onClick={confirmarReserva}
                                    >
                                        <i className="bi bi-check-circle me-2"></i>
                                        Confirmar Reserva ({selecionadas.length})
                                    </button>
                                )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
