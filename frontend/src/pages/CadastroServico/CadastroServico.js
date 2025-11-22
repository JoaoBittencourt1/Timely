import "../styles/Geral.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function CadastroServico() {


const navigate = useNavigate();

const [form, setForm] = useState({
    nome: "",
    tipoServico: "Outros",
    descServico: "",
    valor: "",
    localizacao: ""
});

const [mensagem, setMensagem] = useState("");

function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
}

async function handleSubmit(e) {
    e.preventDefault();

    try {
        const empresa = JSON.parse(localStorage.getItem("empresa"));
        if (!empresa) {
            setMensagem("Empresa não logada!");
            return;
        }

        const response = await axios.post("http://localhost:8080/servico/criar", {
            nome: form.nome,
            tipoServico: form.tipoServico,
            descServico: form.descServico,
            valor: form.valor,
            localizacao: form.localizacao,
            empresaId: empresa.id // adiciona o id da empresa automaticamente
        });

        setMensagem("Serviço cadastrado com sucesso!");
        setTimeout(() => navigate("/servicos"), 1500);

    } catch (error) {
        console.error("Erro ao cadastrar serviço:", error);
        setMensagem("Erro ao conectar ao servidor.");
    }
}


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
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <div className="form-container">
                            <div className="text-center mb-4">
                                <i className="fas fa-concierge-bell text-primary mb-3" style={{ fontSize: "4rem" }}></i>
                                <h2 className="fw-bold text-primary">Cadastro de Serviço</h2>
                                <p className="text-muted">Cadastre os serviços oferecidos pela sua empresa</p>
                            </div>

                            {mensagem && (
                                <div className="alert alert-info text-center">{mensagem}</div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="nome" className="form-label">
                                        <i className="fas fa-tag me-2"></i>Nome do Serviço
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="nome"
                                        name="nome"
                                        value={form.nome}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="tipoServico" className="form-label">
                                        <i className="fas fa-list me-2"></i>Tipo de Serviço
                                    </label>
                                    <select
                                        className="form-control"
                                        id="tipoServico"
                                        name="tipoServico"
                                        value={form.tipoServico}
                                        onChange={handleChange}
                                    >
                                        <option>Beleza e Estética</option>
                                        <option>Saúde e Bem-estar</option>
                                        <option>Manutenção e Reparos</option>
                                        <option>Consultoria</option>
                                        <option>Educação</option>
                                        <option>Tecnologia</option>
                                        <option>Limpeza</option>
                                        <option>Alimentação</option>
                                        <option>Transporte</option>
                                        <option>Outros</option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="descServico" className="form-label">
                                        <i className="fas fa-align-left me-2"></i>Descrição
                                    </label>
                                    <textarea
                                        className="form-control"
                                        id="descServico"
                                        name="descServico"
                                        rows="3"
                                        value={form.descServico}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="valor" className="form-label">
                                        <i className="fas fa-dollar-sign me-2"></i>Valor
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="valor"
                                        name="valor"
                                        value={form.valor}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="localizacao" className="form-label">
                                        <i className="fas fa-map-marker-alt me-2"></i>Localização
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="localizacao"
                                        name="localizacao"
                                        value={form.localizacao}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary w-100 py-3 mb-3">
                                    <i className="fas fa-plus me-2"></i>Cadastrar Serviço
                                </button>
                            </form>

                            <div className="text-center">
                                <p className="text-muted mb-0">
                                    Voltar para o painel
                                    <Link to="/home" className="text-primary text-decoration-none fw-bold">
                                        {" "}Home
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
);


}

export default CadastroServico;
