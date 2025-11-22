import "../styles/Geral.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ListaServicos() {
const [servicos, setServicos] = useState([]);
const [mensagem, setMensagem] = useState("");


useEffect(() => {
    async function fetchServicos() {
        try {
            const response = await axios.get("http://localhost:8080/servico/listar");
            setServicos(response.data);
        } catch (error) {
            console.error("Erro ao buscar serviços:", error);
            setMensagem("Erro ao conectar ao servidor.");
        }
    }

    fetchServicos();
}, []);

return (
    <div>
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
            <div className="container">
                <Link className="navbar-brand fw-bold text-primary" to="/home">
                    <i className="fas fa-clock me-2"></i>Timely
                </Link>
            </div>
        </nav>

        <section className="py-5">
            <div className="container">
                <div className="text-center mb-5">
                    <i className="fas fa-concierge-bell text-primary mb-3" style={{ fontSize: "4rem" }}></i>
                    <h2 className="fw-bold text-primary">Serviços Cadastrados</h2>
                    <p className="text-muted">Confira todos os serviços disponíveis</p>
                </div>

                {mensagem && (
                    <div className="alert alert-danger text-center">{mensagem}</div>
                )}

                <div className="row">
                    {servicos.length === 0 ? (
                        <p className="text-center text-muted">Nenhum serviço cadastrado.</p>
                    ) : (
                        servicos.map((s) => (
                            <div key={s.id} className="col-md-6 col-lg-4 mb-4">
                                <div className="card h-100 shadow-sm">
                                    <div className="card-body">
                                        <h5 className="card-title text-primary">{s.nome}</h5>
                                        <h6 className="card-subtitle mb-2 text-muted">{s.tipoServico}</h6>
                                        <p className="card-text">{s.descServico}</p>
                                        <p className="card-text"><strong>Valor:</strong> {s.valor}</p>
                                        <p className="card-text"><strong>Localização:</strong> {s.localizacao}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="text-center mt-4">
                    <Link to="/home" className="btn btn-primary">
                        <i className="fas fa-arrow-left me-2"></i>Voltar para Home
                    </Link>
                </div>
            </div>
        </section>
    </div>
);

}

export default ListaServicos;
