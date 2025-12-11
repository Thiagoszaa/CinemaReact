import "bootstrap-icons/font/bootstrap-icons.css";

export default function Home() {
    return (
        <div
            style={{
                backgroundImage:
                    "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh",
                height: "100vh",
                width: "100vw",
                padding: "50px 0",
                position: "fixed",
                top: 0,
                left: 0,
                margin: 0,
                overflow: "auto",
            }}
        >
            <div className="container text-center">
                <h1
                    className="fw-bold text-white mb-3"
                    style={{
                        textShadow: "3px 3px 10px rgba(0, 0, 0, 0.8)",
                        fontSize: "3.5rem",
                        letterSpacing: "2px"
                    }}
                >
                    Sistema de Cinema
                </h1>

                <p className="text-white fs-5 mb-5" style={{ opacity: 0.9 }}>
                    Escolha uma das áreas abaixo para gerenciar
                </p>

                <div className="row justify-content-center g-4">
                    {/* FILMES */}
                    <div className="col-md-4 col-lg-3">
                        <a href="/filmes" className="text-decoration-none">
                            <div
                                className="card bg-dark text-white shadow-lg border-0 h-100"
                                style={{
                                    transition: "all 0.3s ease",
                                    cursor: "pointer",
                                    backgroundColor: "rgba(20, 20, 20, 0.85) !important"
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
                                    e.currentTarget.style.boxShadow = "0 15px 40px rgba(220, 38, 38, 0.4)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                                    e.currentTarget.style.boxShadow = "";
                                }}
                            >
                                <div className="card-body py-5">
                                    <i
                                        className="bi bi-film fs-1 mb-3"
                                        style={{ color: "#dc2626" }}
                                    ></i>
                                    <h4 className="mt-3 fw-bold">Filmes</h4>
                                    <p className="text-white-50 small mb-0">
                                        Gerencie seu catálogo
                                    </p>
                                </div>
                            </div>
                        </a>
                    </div>

                    {/* SALAS */}
                    <div className="col-md-4 col-lg-3">
                        <a href="/salas" className="text-decoration-none">
                            <div
                                className="card bg-dark text-white shadow-lg border-0 h-100"
                                style={{
                                    transition: "all 0.3s ease",
                                    cursor: "pointer",
                                    backgroundColor: "rgba(20, 20, 20, 0.85) !important"
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
                                    e.currentTarget.style.boxShadow = "0 15px 40px rgba(59, 130, 246, 0.4)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                                    e.currentTarget.style.boxShadow = "";
                                }}
                            >
                                <div className="card-body py-5">
                                    <i
                                        className="bi bi-door-closed fs-1 mb-3"
                                        style={{ color: "#3b82f6" }}
                                    ></i>
                                    <h4 className="mt-3 fw-bold">Salas</h4>
                                    <p className="text-white-50 small mb-0">
                                        Configure as salas
                                    </p>
                                </div>
                            </div>
                        </a>
                    </div>

                    {/* SESSÕES */}
                    <div className="col-md-4 col-lg-3">
                        <a href="/sessoes" className="text-decoration-none">
                            <div
                                className="card bg-dark text-white shadow-lg border-0 h-100"
                                style={{
                                    transition: "all 0.3s ease",
                                    cursor: "pointer",
                                    backgroundColor: "rgba(20, 20, 20, 0.85) !important"
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
                                    e.currentTarget.style.boxShadow = "0 15px 40px rgba(34, 197, 94, 0.4)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                                    e.currentTarget.style.boxShadow = "";
                                }}
                            >
                                <div className="card-body py-5">
                                    <i
                                        className="bi bi-clock-history fs-1 mb-3"
                                        style={{ color: "#22c55e" }}
                                    ></i>
                                    <h4 className="mt-3 fw-bold">Sessões</h4>
                                    <p className="text-white-50 small mb-0">
                                        Organize os horários
                                    </p>
                                </div>
                            </div>
                        </a>
                    </div>

                    {/* VENDAS */}
                    <div className="col-md-4 col-lg-3">
                        <a href="/vendas" className="text-decoration-none">
                            <div
                                className="card bg-dark text-white shadow-lg border-0 h-100"
                                style={{
                                    transition: "all 0.3s ease",
                                    cursor: "pointer",
                                    backgroundColor: "rgba(20, 20, 20, 0.85) !important"
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
                                    e.currentTarget.style.boxShadow = "0 15px 40px rgba(168, 85, 247, 0.4)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0) scale(1)";
                                    e.currentTarget.style.boxShadow = "";
                                }}
                            >
                                <div className="card-body py-5">
                                    <i
                                        className="bi bi-ticket-perforated fs-1 mb-3"
                                        style={{ color: "#a855f7" }}
                                    ></i>
                                    <h4 className="mt-3 fw-bold">Vendas</h4>
                                    <p className="text-white-50 small mb-0">
                                        Venda de ingressos
                                    </p>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>

                <div className="mt-5 pt-4">
                    <p className="text-white-50 small">
                        <i className="bi bi-info-circle me-2"></i>
                        Clique em qualquer card para acessar a área desejada
                    </p>
                </div>
            </div>
        </div>
    );
}