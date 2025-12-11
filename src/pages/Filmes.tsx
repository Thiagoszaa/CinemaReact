import { useState, useEffect } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { z } from "zod";

/* -------------------------------
    VALIDAÇÃO ZOD
-------------------------------- */

const FilmeSchema = z.object({
    titulo: z.string().min(1, "Título é obrigatório."),
    sinopse: z.string().min(10, "Sinopse deve ter no mínimo 10 caracteres."),
    classificacao: z.string().optional(),
    duracao: z.preprocess(
        (v) => Number(v),
        z.number().positive("Duração deve ser maior que 0.")
    ),
    elenco: z.string().optional(),
    genero: z.string().optional(),
    dataInicial: z.string().min(1, "Data inicial é obrigatória."),
    dataFinal: z.string().min(1, "Data final é obrigatória.")
}).refine((data) => {
    return new Date(data.dataInicial) <= new Date(data.dataFinal);
}, {
    message: "Data inicial não pode ser maior que a data final.",
    path: ["dataInicial"]
});

/* -------------------------------
    INTERFACE TYPESCRIPT
-------------------------------- */

export interface Filme {
    id: number;
    titulo: string;
    sinopse: string;
    classificacao?: string;
    duracao: number;
    elenco?: string;
    genero?: string;
    dataInicial: string;
    dataFinal: string;
}

/* -------------------------------
    COMPONENTE PRINCIPAL
-------------------------------- */

export default function Filmes() {

    const [filmes, setFilmes] = useState<Filme[]>([]);
    const [form, setForm] = useState<Partial<Filme>>({});
    const [erros, setErros] = useState<string[]>([]);

    /* CARREGAR FILMES */
    useEffect(() => {
        fetch("http://localhost:3001/filmes")
            .then((res) => res.json())
            .then((data) => setFilmes(data))
            .catch(() => console.error("Erro ao carregar filmes"));
    }, []);

    const atualizarForm = (campo: keyof Filme, valor: any) => {
        setForm((prev) => ({ ...prev, [campo]: valor }));
    };

    /* CADASTRAR FILME */
    const cadastrarFilme = async () => {
        setErros([]);

        const resultado = FilmeSchema.safeParse(form);

        if (!resultado.success) {
            const mensagens = resultado.error.errors.map((err) => err.message);
            setErros(mensagens);
            return;
        }

        const novo: Filme = {
            id: Date.now(),
            ...resultado.data
        };

        try {
            await fetch("http://localhost:3001/filmes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novo)
            });

            setFilmes([...filmes, novo]);
            setForm({});
            alert("🎬 Filme cadastrado com sucesso!");
        } catch {
            alert("❌ Erro ao salvar no servidor!");
        }
    };

    /* REMOVER FILME */
    const remover = async (id: number) => {
        if (!window.confirm("Tem certeza que deseja remover este filme?")) return;

        await fetch(`http://localhost:3001/filmes/${id}`, {
            method: "DELETE"
        });

        setFilmes(filmes.filter((f) => f.id !== id));
    };

    /* -------------------------------
        INTERFACE VISUAL
    -------------------------------- */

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
                overflow: "auto"
            }}
        >
            <div className="container">

                {/* TÍTULO */}
                <div className="text-center mb-5">
                    <h1 className="text-white fw-bold">🎬 Cadastro de Filmes</h1>
                    <p className="text-white-50">
                        Gerencie o catálogo de filmes do cinema
                    </p>
                </div>

                {/* ERROS DE VALIDAÇÃO */}
                {erros.length > 0 && (
                    <div className="alert alert-danger">
                        <ul className="mb-0">
                            {erros.map((e, i) => (
                                <li key={i}>{e}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* FORM */}
                <div
                    className="card border-0 shadow-lg mb-4"
                    style={{
                        backgroundColor: "rgba(255,255,255,0.1)",
                        borderRadius: "15px"
                    }}
                >
                    <div className="card-body p-4">
                        <h4 className="text-white mb-4">
                            <i className="bi bi-film me-2" /> Novo Filme
                        </h4>

                        <div className="row g-3">

                            <div className="col-md-8">
                                <input
                                    className="form-control form-control-lg"
                                    placeholder="Título do filme"
                                    value={form.titulo || ""}
                                    onChange={(e) => atualizarForm("titulo", e.target.value)}
                                />
                            </div>

                            <div className="col-md-4">
                                <select
                                    className="form-select form-select-lg"
                                    value={form.classificacao || ""}
                                    onChange={(e) =>
                                        atualizarForm("classificacao", e.target.value)
                                    }
                                >
                                    <option value="">Classificação</option>
                                    <option value="Livre">Livre</option>
                                    <option value="10 anos">10 anos</option>
                                    <option value="12 anos">12 anos</option>
                                    <option value="14 anos">14 anos</option>
                                    <option value="16 anos">16 anos</option>
                                    <option value="18 anos">18 anos</option>
                                </select>
                            </div>

                            <div className="col-md-4">
                                <input
                                    type="number"
                                    className="form-control form-control-lg"
                                    placeholder="Duração (min)"
                                    value={form.duracao || ""}
                                    onChange={(e) =>
                                        atualizarForm("duracao", e.target.value)
                                    }
                                />
                            </div>

                            <div className="col-md-4">
                                <input
                                    className="form-control form-control-lg"
                                    placeholder="Gênero"
                                    value={form.genero || ""}
                                    onChange={(e) => atualizarForm("genero", e.target.value)}
                                />
                            </div>

                            <div className="col-md-4">
                                <input
                                    className="form-control form-control-lg"
                                    placeholder="Elenco"
                                    value={form.elenco || ""}
                                    onChange={(e) => atualizarForm("elenco", e.target.value)}
                                />
                            </div>

                            <div className="col-md-6">
                                <input
                                    type="date"
                                    className="form-control form-control-lg"
                                    value={form.dataInicial || ""}
                                    onChange={(e) =>
                                        atualizarForm("dataInicial", e.target.value)
                                    }
                                />
                            </div>

                            <div className="col-md-6">
                                <input
                                    type="date"
                                    className="form-control form-control-lg"
                                    value={form.dataFinal || ""}
                                    onChange={(e) =>
                                        atualizarForm("dataFinal", e.target.value)
                                    }
                                />
                            </div>

                            <div className="col-12">
                                <textarea
                                    className="form-control form-control-lg"
                                    rows={4}
                                    placeholder="Sinopse..."
                                    value={form.sinopse || ""}
                                    onChange={(e) => atualizarForm("sinopse", e.target.value)}
                                />
                            </div>

                            <div className="col-12">
                                <button
                                    className="btn btn-danger btn-lg w-100"
                                    onClick={cadastrarFilme}
                                >
                                    <i className="bi bi-plus-circle me-2" />
                                    Cadastrar Filme
                                </button>
                            </div>

                        </div>
                    </div>
                </div>

                {/* LISTA DE FILMES */}
                <div className="row g-4">
                    {filmes.map((f) => (
                        <div key={f.id} className="col-md-6 col-lg-4">
                            <div
                                className="card border-0 shadow-lg h-100"
                                style={{
                                    backgroundColor: "rgba(255,255,255,0.1)",
                                    borderRadius: "15px"
                                }}
                            >
                                <div className="card-body p-4">
                                    <div className="d-flex justify-content-between">
                                        <h5 className="text-white">{f.titulo}</h5>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => remover(f.id)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </div>

                                    <p className="text-white-50 small mt-2">
                                        {f.sinopse}
                                    </p>

                                    <p className="text-white-50 small mt-1">
                                        <b>Duração:</b> {f.duracao} min
                                    </p>

                                    <p className="text-white-50 small mt-1">
                                        <b>Exibição:</b> {f.dataInicial} → {f.dataFinal}
                                    </p>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
