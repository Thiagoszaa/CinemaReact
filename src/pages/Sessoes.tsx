import React, { useEffect, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { z } from "zod";

/* ===============================
    ZOD — VALIDAÇÃO DA SESSÃO
================================*/
const sessaoSchema = z.object({
    filmeId: z.number().positive("Filme obrigatório"),
    salaId: z.number().positive("Sala obrigatória"),
    data: z.string().refine(d => /^\d{4}-\d{2}-\d{2}$/.test(d), "Data inválida"),
    horario: z.string().refine(h => /^\d{2}:\d{2}$/.test(h), "Horário inválido"),
});

type SessaoForm = z.infer<typeof sessaoSchema>;

/* ===============================
    TIPOS
================================*/
interface Filme {
    id: number;
    titulo: string;
}

interface Sala {
    id: number;
    numero: number;
}

interface Sessao {
    id: number;
    filmeId: number;
    salaId: number;
    data: string;
    horario: string;
}

/* ===============================
    COMPONENTE PRINCIPAL
================================*/
export default function Sessoes() {
    const [filmes, setFilmes] = useState<Filme[]>([]);
    const [salas, setSalas] = useState<Sala[]>([]);
    const [sessoes, setSessoes] = useState<Sessao[]>([]);

    const [form, setForm] = useState<Partial<SessaoForm>>({
        filmeId: undefined,
        salaId: undefined,
        data: "",
        horario: ""
    });

    const [erros, setErros] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);

    /* ============================
        CARREGAR DADOS API
    ============================*/
    useEffect(() => {
        fetch("http://localhost:3001/filmes")
            .then(r => r.json())
            .then(setFilmes);

        fetch("http://localhost:3001/salas")
            .then(r => r.json())
            .then(setSalas);

        fetch("http://localhost:3001/sessoes")
            .then(r => r.json())
            .then(setSessoes);
    }, []);

    const atualizarForm = (campo: keyof SessaoForm, valor: any) => {
        setForm(prev => ({ ...prev, [campo]: valor }));
        setErros(prev => ({ ...prev, [campo]: "" }));
    };

    /* ============================
        SALVAR SESSÃO
    ============================*/
    const salvar = async () => {
        setErros({});
        setLoading(true);

        const parsed = sessaoSchema.safeParse({
            filmeId: Number(form.filmeId),
            salaId: Number(form.salaId),
            data: form.data,
            horario: form.horario
        });

        if (!parsed.success) {
            const e: Record<string, string> = {};
            parsed.error.issues.forEach(i => {
                e[i.path[0]] = i.message;
            });
            setErros(e);
            setLoading(false);
            return;
        }

        const novaSessao: Sessao = {
            id: Date.now(),
            ...parsed.data
        };

        await fetch("http://localhost:3001/sessoes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novaSessao)
        });

        setSessoes(prev => [...prev, novaSessao]);
        setForm({ filmeId: undefined, salaId: undefined, data: "", horario: "" });
        setLoading(false);
    };

    /* ============================
        REMOVER
    ============================*/
    const remover = async (id: number) => {
        if (!window.confirm("Deseja remover esta sessão?")) return;

        await fetch(`http://localhost:3001/sessoes/${id}`, { method: "DELETE" });

        setSessoes(prev => prev.filter(s => s.id !== id));
    };

    /* ============================
        OBTER TÍTULO DO FILME
    ============================*/
    const getFilme = (id: number) =>
        filmes.find(f => Number(f.id) === Number(id))?.titulo || "—";

    /* ============================
        AGRUPAR POR DATA
    ============================*/
    const agrupado = sessoes.reduce((acc, s) => {
        (acc[s.data] = acc[s.data] || []).push(s);
        return acc;
    }, {} as Record<string, Sessao[]>);

    return (
        <div
            style={{
                backgroundImage:
                    "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.75)), url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh",
                width: "100vw",
                padding: "40px 0",
                position: "fixed",
                top: 0,
                left: 0,
                overflow: "auto"
            }}
        >
            <div className="container">

                {/* ============================ TÍTULO ============================ */}
                <div className="text-center mb-5">
                    <h1 className="text-white fw-bold">
                        ⏰ Gerenciamento de Sessões
                    </h1>
                    <p className="text-white-50">
                        Organize os horários e salas de exibição
                    </p>
                </div>

                {/* ============================ FORMULÁRIO ============================ */}
                <div className="card shadow-lg border-0 mb-5"
                     style={{ background: "rgba(255,255,255,0.08)", borderRadius: 15 }}>
                    <div className="card-body p-4">

                        <h4 className="text-white mb-4">
                            <i className="bi bi-calendar-plus me-2"></i>
                            Nova Sessão
                        </h4>

                        <div className="row g-3">

                            {/* FILME */}
                            <div className="col-md-3">
                                <select
                                    className={`form-select form-select-lg ${erros.filmeId ? "is-invalid" : ""}`}
                                    value={form.filmeId ?? ""}
                                    onChange={e => atualizarForm("filmeId", Number(e.target.value))}
                                >
                                    <option value="">Selecione o filme</option>
                                    {filmes.map(f => (
                                        <option key={f.id} value={f.id}>{f.titulo}</option>
                                    ))}
                                </select>
                                {erros.filmeId && <div className="invalid-feedback d-block">{erros.filmeId}</div>}
                            </div>

                            {/* SALA */}
                            <div className="col-md-3">
                                <select
                                    className={`form-select form-select-lg ${erros.salaId ? "is-invalid" : ""}`}
                                    value={form.salaId ?? ""}
                                    onChange={e => atualizarForm("salaId", Number(e.target.value))}
                                >
                                    <option value="">Selecione a sala</option>
                                    {salas.map(s => (
                                        <option key={s.id} value={s.id}>Sala {s.numero}</option>
                                    ))}
                                </select>
                                {erros.salaId && <div className="invalid-feedback d-block">{erros.salaId}</div>}
                            </div>

                            {/* DATA */}
                            <div className="col-md-3">
                                <input
                                    type="date"
                                    className={`form-control form-control-lg ${erros.data ? "is-invalid" : ""}`}
                                    value={form.data || ""}
                                    onChange={e => atualizarForm("data", e.target.value)}
                                />
                                {erros.data && <div className="invalid-feedback d-block">{erros.data}</div>}
                            </div>

                            {/* HORÁRIO */}
                            <div className="col-md-3">
                                <input
                                    type="time"
                                    className={`form-control form-control-lg ${erros.horario ? "is-invalid" : ""}`}
                                    value={form.horario || ""}
                                    onChange={e => atualizarForm("horario", e.target.value)}
                                />
                                {erros.horario && <div className="invalid-feedback d-block">{erros.horario}</div>}
                            </div>

                            {/* BOTÃO */}
                            <div className="col-md-12">
                                <button
                                    className="btn btn-primary btn-lg w-100 mt-3"
                                    onClick={salvar}
                                    disabled={loading}
                                >
                                    {loading ?
                                        <span className="spinner-border spinner-border-sm"></span>
                                        :
                                        <>
                                            <i className="bi bi-plus-circle me-2"></i>
                                            Criar Sessão
                                        </>
                                    }
                                </button>
                            </div>

                        </div>
                    </div>
                </div>

                {/* ============================ LISTA DE SESSÕES ============================ */}
                <h4 className="text-white mb-3">
                    <i className="bi bi-list-ul me-2"></i>
                    Programação
                </h4>

                {Object.keys(agrupado).length === 0 && (
                    <p className="text-white-50">Nenhuma sessão cadastrada.</p>
                )}

                {Object.keys(agrupado).sort().map(data => (
                    <div key={data}
                         className="card border-0 shadow-lg mb-4"
                         style={{ background: "rgba(255,255,255,0.08)", borderRadius: 15 }}>

                        <div className="card-body p-4">

                            {/* DATA */}
                            <h5 className="text-white mb-3">
                                <i className="bi bi-calendar-event me-2"></i>
                                {new Date(data + "T00:00:00").toLocaleDateString("pt-BR", {
                                    weekday: "long",
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric"
                                })}
                            </h5>

                            {/* SESSÕES */}
                            <div className="row g-3">
                                {agrupado[data].map(sessao => (
                                    <div className="col-md-4" key={sessao.id}>
                                        <div
                                            className="card border-0 h-100 p-3"
                                            style={{
                                                background: "rgba(40,40,40,0.85)",
                                                borderRadius: 12
                                            }}
                                        >
                                            <h6 className="text-white mb-2">
                                                {getFilme(sessao.filmeId)}
                                            </h6>

                                            <p className="text-white-50 m-0">
                                                <i className="bi bi-door-open me-1"></i>
                                                Sala {sessao.salaId}
                                            </p>

                                            <p className="text-white-50 m-0">
                                                <i className="bi bi-clock me-1"></i>
                                                {sessao.horario}
                                            </p>

                                            <button
                                                className="btn btn-danger btn-sm mt-3"
                                                onClick={() => remover(sessao.id)}
                                            >
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
}
