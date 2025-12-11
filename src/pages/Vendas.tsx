import React, { useEffect, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

/* ===================== TIPOS ===================== */

interface Filme {
    id: number;
    titulo: string;
}

interface Sessao {
    id: number;
    filmeId: number;
    salaId: number;
    data: string;
    horario: string;
}

interface Lanche {
    id: number;
    nome: string;
    descricao: string;
    valorUnitario: number;
    imagem: string;
}

interface VendaIngresso {
    sessaoId: number;
    filme: string;
    salaId: number;
    data: string;
    horario: string;
    inteira: number;
    meia: number;
    subtotal: number;
}

interface VendaLanche {
    lancheId: number;
    nome: string;
    valorUnitario: number;
    quantidade: number;
    subtotal: number;
}

/* ===================== COMPONENTE ===================== */

export default function Vendas() {
    const [filmes, setFilmes] = useState<Filme[]>([]);
    const [sessoes, setSessoes] = useState<Sessao[]>([]);
    const [lanches, setLanches] = useState<Lanche[]>([]);
    const [ingressos, setIngressos] = useState<VendaIngresso[]>([]);
    const [carrinho, setCarrinho] = useState<VendaLanche[]>([]);

    const PRECO_INTEIRA = 40;
    const PRECO_MEIA = 20;

    /* ===================== LOAD ===================== */

    useEffect(() => {
        fetch("http://localhost:3001/filmes")
            .then(r => r.json())
            .then(setFilmes);

        fetch("http://localhost:3001/sessoes")
            .then(r => r.json())
            .then(setSessoes);

        fetch("http://localhost:3001/lanches")
            .then(r => r.json())
            .then(setLanches);
    }, []);

    /* ===================== FUNÇÕES AUXILIARES ===================== */

    const getFilme = (id: number) =>
        filmes.find(f => Number(f.id) === Number(id))?.titulo || "—";

    const getSessao = (id: number) =>
        sessoes.find(s => Number(s.id) === Number(id));

    /* ===================== INGRESSOS ===================== */

    const adicionarIngresso = (sessaoId: number) => {
        if (ingressos.some(i => i.sessaoId === sessaoId)) {
            alert("Sessão já adicionada");
            return;
        }

        const sessao = getSessao(sessaoId);
        if (!sessao) return;

        setIngressos(prev => [
            ...prev,
            {
                sessaoId,
                filme: getFilme(sessao.filmeId),
                salaId: sessao.salaId,
                data: sessao.data,
                horario: sessao.horario,
                inteira: 1,
                meia: 0,
                subtotal: PRECO_INTEIRA
            }
        ]);
    };

    const atualizarQtd = (
        sessaoId: number,
        tipo: "inteira" | "meia",
        valor: number
    ) => {
        setIngressos(prev =>
            prev.map(i => {
                if (i.sessaoId !== sessaoId) return i;

                const inteira = tipo === "inteira" ? valor : i.inteira;
                const meia = tipo === "meia" ? valor : i.meia;

                return {
                    ...i,
                    inteira,
                    meia,
                    subtotal: inteira * PRECO_INTEIRA + meia * PRECO_MEIA
                };
            })
        );
    };

    const removerIngresso = (sessaoId: number) => {
        setIngressos(prev => prev.filter(i => i.sessaoId !== sessaoId));
    };

    /* ===================== LANCHES ===================== */

    const adicionarLanche = (lanche: Lanche) => {
        const existe = carrinho.find(c => c.lancheId === lanche.id);

        if (existe) {
            setCarrinho(prev =>
                prev.map(c =>
                    c.lancheId === lanche.id
                        ? {
                            ...c,
                            quantidade: c.quantidade + 1,
                            subtotal: (c.quantidade + 1) * c.valorUnitario
                        }
                        : c
                )
            );
        } else {
            setCarrinho(prev => [
                ...prev,
                {
                    lancheId: lanche.id,
                    nome: lanche.nome,
                    valorUnitario: lanche.valorUnitario,
                    quantidade: 1,
                    subtotal: lanche.valorUnitario
                }
            ]);
        }
    };

    const atualizarQtdLanche = (lancheId: number, quantidade: number) => {
        if (quantidade <= 0) {
            removerLanche(lancheId);
            return;
        }

        setCarrinho(prev =>
            prev.map(c =>
                c.lancheId === lancheId
                    ? {
                        ...c,
                        quantidade,
                        subtotal: quantidade * c.valorUnitario
                    }
                    : c
            )
        );
    };

    const removerLanche = (lancheId: number) => {
        setCarrinho(prev => prev.filter(c => c.lancheId !== lancheId));
    };

    /* ===================== TOTAIS ===================== */

    const totalIngressos = ingressos.reduce((t, i) => t + i.subtotal, 0);
    const totalLanches = carrinho.reduce((t, c) => t + c.subtotal, 0);
    const total = totalIngressos + totalLanches;

    /* ===================== FINALIZAR ===================== */

    const finalizarVenda = async () => {
        if (!ingressos.length && !carrinho.length) {
            alert("Nenhum item selecionado");
            return;
        }

        const venda = {
            id: Date.now(),
            data: new Date().toISOString(),
            ingressos,
            lanches: carrinho,
            totalIngressos,
            totalLanches,
            total
        };

        await fetch("http://localhost:3001/vendas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(venda)
        });

        alert("✅ Venda finalizada com sucesso!");
        setIngressos([]);
        setCarrinho([]);
    };

    /* ===================== JSX ===================== */

    return (
        <div
            style={{
                backgroundImage:
                    "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.75)), url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4')",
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
                overflow: "auto"
            }}
        >
            <div className="container" style={{ position: "relative", zIndex: 2 }}>

                {/* Título */}
                <div className="text-center mb-5">
                    <h1 className="text-white fw-bold">🎟️ Vendas de Ingressos & Lanches</h1>
                    <p className="text-white-50">
                        Selecione as sessões e lanches para finalizar a venda
                    </p>
                </div>

                <div className="row g-4">

                    {/* COLUNA ESQUERDA - Sessões e Lanches */}
                    <div className="col-lg-7">

                        {/* Sessões Disponíveis */}
                        <div
                            className="card border-0 shadow-lg mb-4"
                            style={{
                                backgroundColor: "rgba(20,20,20,0.9)",
                                borderRadius: 15
                            }}
                        >
                            <div className="card-body p-4">
                                <h4 className="text-white mb-4">
                                    <i className="bi bi-film me-2" style={{ color: "#3b82f6" }}></i>
                                    Sessões Disponíveis
                                </h4>

                                {sessoes.length === 0 ? (
                                    <div className="text-center py-5">
                                        <i className="bi bi-calendar-x text-white-50" style={{ fontSize: "3rem" }}></i>
                                        <p className="text-white-50 mt-3">Nenhuma sessão disponível</p>
                                    </div>
                                ) : (
                                    <div className="row g-3">
                                        {sessoes.map(s => {
                                            const jaAdicionado = ingressos.some(i => i.sessaoId === s.id);
                                            return (
                                                <div key={s.id} className="col-12">
                                                    <div
                                                        className="card border-0"
                                                        style={{
                                                            backgroundColor: jaAdicionado
                                                                ? "rgba(34,197,94,0.15)"
                                                                : "rgba(40,40,40,0.8)",
                                                            borderRadius: 12,
                                                            cursor: jaAdicionado ? "default" : "pointer",
                                                            border: jaAdicionado
                                                                ? "2px solid #22c55e"
                                                                : "2px solid transparent",
                                                            transition: "all 0.2s ease"
                                                        }}
                                                        onClick={() => !jaAdicionado && adicionarIngresso(s.id)}
                                                        onMouseEnter={(e) => {
                                                            if (!jaAdicionado) {
                                                                e.currentTarget.style.backgroundColor = "rgba(59,130,246,0.2)";
                                                                e.currentTarget.style.borderColor = "#3b82f6";
                                                            }
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            if (!jaAdicionado) {
                                                                e.currentTarget.style.backgroundColor = "rgba(40,40,40,0.8)";
                                                                e.currentTarget.style.borderColor = "transparent";
                                                            }
                                                        }}
                                                    >
                                                        <div className="card-body p-3">
                                                            <div className="d-flex justify-content-between align-items-start">
                                                                <div className="flex-grow-1">
                                                                    <h5 className="text-white mb-2">
                                                                        {getFilme(s.filmeId)}
                                                                    </h5>
                                                                    <div className="d-flex gap-3 mb-2">
                                                                        <span className="text-white-50 small">
                                                                            <i className="bi bi-calendar3 me-1"></i>
                                                                            {new Date(s.data + "T00:00:00").toLocaleDateString("pt-BR")}
                                                                        </span>
                                                                        <span className="text-white-50 small">
                                                                            <i className="bi bi-clock me-1"></i>
                                                                            {s.horario}
                                                                        </span>
                                                                        <span className="text-white-50 small">
                                                                            <i className="bi bi-door-open me-1"></i>
                                                                            Sala {s.salaId}
                                                                        </span>
                                                                    </div>

                                                                    <div className="d-flex gap-2">
                                                                        <span className="badge bg-primary">
                                                                            Inteira R$ {PRECO_INTEIRA.toFixed(2)}
                                                                        </span>
                                                                        <span className="badge bg-success">
                                                                            Meia R$ {PRECO_MEIA.toFixed(2)}
                                                                        </span>
                                                                    </div>
                                                                </div>

                                                                {jaAdicionado ? (
                                                                    <span className="badge bg-success px-3 py-2">
                                                                        <i className="bi bi-check-circle me-1"></i>
                                                                        Adicionado
                                                                    </span>
                                                                ) : (
                                                                    <button className="btn btn-primary btn-sm px-3">
                                                                        <i className="bi bi-plus-circle me-1"></i>
                                                                        Adicionar
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Lanches e Combos */}
                        <div
                            className="card border-0 shadow-lg"
                            style={{
                                backgroundColor: "rgba(20,20,20,0.9)",
                                borderRadius: 15
                            }}
                        >
                            <div className="card-body p-4">
                                <h4 className="text-white mb-4">
                                    <i className="bi bi-cup-straw me-2" style={{ color: "#f59e0b" }}></i>
                                    Lanches & Combos
                                </h4>

                                {lanches.length === 0 ? (
                                    <div className="text-center py-5">
                                        <i className="bi bi-shop text-white-50" style={{ fontSize: "3rem" }}></i>
                                        <p className="text-white-50 mt-3">Nenhum lanche disponível</p>
                                    </div>
                                ) : (
                                    <div className="row g-3">
                                        {lanches.map(l => (
                                            <div key={l.id} className="col-md-6">
                                                <div
                                                    className="card border-0 h-100"
                                                    style={{
                                                        backgroundColor: "rgba(40,40,40,0.8)",
                                                        borderRadius: 12,
                                                        overflow: "hidden"
                                                    }}
                                                >
                                                    <img
                                                        src={l.imagem}
                                                        alt={l.nome}
                                                        style={{
                                                            width: "100%",
                                                            height: "150px",
                                                            objectFit: "cover"
                                                        }}
                                                    />
                                                    <div className="card-body p-3">
                                                        <h6 className="text-white mb-1">{l.nome}</h6>
                                                        <p className="text-white-50 small mb-2">{l.descricao}</p>
                                                        <div className="d-flex justify-content-between align-items-center">
                                                            <span className="text-success fw-bold">
                                                                R$ {l.valorUnitario.toFixed(2)}
                                                            </span>
                                                            <button
                                                                className="btn btn-warning btn-sm"
                                                                onClick={() => adicionarLanche(l)}
                                                            >
                                                                <i className="bi bi-plus-circle me-1"></i>
                                                                Adicionar
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* COLUNA DIREITA - Resumo do Pedido */}
                    <div className="col-lg-5">
                        <div
                            className="card border-0 shadow-lg sticky-top"
                            style={{
                                backgroundColor: "rgba(20,20,20,0.95)",
                                borderRadius: 15,
                                top: 20
                            }}
                        >
                            <div className="card-body p-4">
                                <h4 className="text-white mb-4">
                                    <i className="bi bi-cart-check me-2" style={{ color: "#22c55e" }}></i>
                                    Resumo do Pedido
                                </h4>

                                {ingressos.length === 0 && carrinho.length === 0 ? (
                                    <div className="text-center py-5">
                                        <i className="bi bi-cart-x text-white-50" style={{ fontSize: "3rem" }}></i>
                                        <p className="text-white-50 mt-3">Nenhum item adicionado</p>
                                    </div>
                                ) : (
                                    <>
                                        {/* Ingressos */}
                                        {ingressos.length > 0 && (
                                            <div className="mb-4">
                                                <h6 className="text-white-50 small mb-3">
                                                    <i className="bi bi-ticket-perforated me-1"></i> INGRESSOS
                                                </h6>

                                                {ingressos.map(i => (
                                                    <div
                                                        key={i.sessaoId}
                                                        className="card border-0 mb-3"
                                                        style={{
                                                            backgroundColor: "rgba(40,40,40,0.6)",
                                                            borderRadius: 10
                                                        }}
                                                    >
                                                        <div className="card-body p-3">
                                                            <div className="d-flex justify-content-between align-items-start mb-3">
                                                                <div>
                                                                    <h6 className="text-white mb-1">{i.filme}</h6>
                                                                    <small className="text-white-50">
                                                                        {new Date(i.data + "T00:00:00").toLocaleDateString("pt-BR")} — {i.horario}
                                                                    </small>
                                                                </div>
                                                                <button
                                                                    className="btn btn-danger btn-sm"
                                                                    onClick={() => removerIngresso(i.sessaoId)}
                                                                >
                                                                    <i className="bi bi-trash"></i>
                                                                </button>
                                                            </div>

                                                            <div className="row g-2 mb-2">
                                                                <div className="col-6">
                                                                    <label className="text-white-50 small mb-1">
                                                                        Inteira (R$ {PRECO_INTEIRA})
                                                                    </label>
                                                                    <input
                                                                        type="number"
                                                                        min={0}
                                                                        className="form-control form-control-sm"
                                                                        value={i.inteira}
                                                                        onChange={(e) =>
                                                                            atualizarQtd(
                                                                                i.sessaoId,
                                                                                "inteira",
                                                                                Number(e.target.value)
                                                                            )
                                                                        }
                                                                    />
                                                                </div>
                                                                <div className="col-6">
                                                                    <label className="text-white-50 small mb-1">
                                                                        Meia (R$ {PRECO_MEIA})
                                                                    </label>
                                                                    <input
                                                                        type="number"
                                                                        min={0}
                                                                        className="form-control form-control-sm"
                                                                        value={i.meia}
                                                                        onChange={(e) =>
                                                                            atualizarQtd(
                                                                                i.sessaoId,
                                                                                "meia",
                                                                                Number(e.target.value)
                                                                            )
                                                                        }
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="text-end">
                                                                <span className="badge bg-success">
                                                                    Subtotal: R$ {i.subtotal.toFixed(2)}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Lanches */}
                                        {carrinho.length > 0 && (
                                            <div className="mb-4">
                                                <h6 className="text-white-50 small mb-3">
                                                    <i className="bi bi-cup-straw me-1"></i> LANCHES
                                                </h6>

                                                {carrinho.map(c => (
                                                    <div
                                                        key={c.lancheId}
                                                        className="card border-0 mb-3"
                                                        style={{
                                                            backgroundColor: "rgba(40,40,40,0.6)",
                                                            borderRadius: 10
                                                        }}
                                                    >
                                                        <div className="card-body p-3">
                                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                                <div>
                                                                    <h6 className="text-white mb-1">{c.nome}</h6>
                                                                    <small className="text-white-50">
                                                                        R$ {c.valorUnitario.toFixed(2)} cada
                                                                    </small>
                                                                </div>
                                                                <button
                                                                    className="btn btn-danger btn-sm"
                                                                    onClick={() => removerLanche(c.lancheId)}
                                                                >
                                                                    <i className="bi bi-trash"></i>
                                                                </button>
                                                            </div>

                                                            <div className="d-flex justify-content-between align-items-center">
                                                                <div className="d-flex align-items-center gap-2">
                                                                    <label className="text-white-50 small mb-0">Qtd:</label>
                                                                    <input
                                                                        type="number"
                                                                        min={1}
                                                                        className="form-control form-control-sm"
                                                                        style={{ width: "70px" }}
                                                                        value={c.quantidade}
                                                                        onChange={(e) =>
                                                                            atualizarQtdLanche(
                                                                                c.lancheId,
                                                                                Number(e.target.value)
                                                                            )
                                                                        }
                                                                    />
                                                                </div>
                                                                <span className="badge bg-warning text-dark">
                                                                    R$ {c.subtotal.toFixed(2)}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Total e Botão Finalizar */}
                                        <div className="border-top border-secondary pt-3 mt-4">
                                            {totalIngressos > 0 && (
                                                <div className="d-flex justify-content-between text-white-50 mb-2">
                                                    <span>Ingressos:</span>
                                                    <span>R$ {totalIngressos.toFixed(2)}</span>
                                                </div>
                                            )}
                                            {totalLanches > 0 && (
                                                <div className="d-flex justify-content-between text-white-50 mb-3">
                                                    <span>Lanches:</span>
                                                    <span>R$ {totalLanches.toFixed(2)}</span>
                                                </div>
                                            )}

                                            <div className="d-flex justify-content-between align-items-center mb-4">
                                                <h4 className="text-white mb-0">Total</h4>
                                                <h2 className="text-success mb-0">
                                                    R$ {total.toFixed(2)}
                                                </h2>
                                            </div>

                                            <button
                                                className="btn btn-success btn-lg w-100 fw-bold"
                                                style={{ padding: "15px" }}
                                                onClick={finalizarVenda}
                                            >
                                                <i className="bi bi-check-circle me-2"></i>
                                                Finalizar Venda
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}