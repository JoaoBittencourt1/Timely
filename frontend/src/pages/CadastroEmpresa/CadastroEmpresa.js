import "../styles/Geral.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";


import { Link } from "react-router-dom";


function CadastroEmpresa() {
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
                <div className="container">
                    <Link className="navbar-brand fw-bold text-primary" to="/home">
                        <i className="fas fa-clock me-2"></i>Timely
                    </Link>
                </div>
            </nav>

            {/* Registration Form */}
            <section className="py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-8 col-lg-6">
                            <div className="form-container">
                                <div className="text-center mb-4">
                                    <i
                                        className="fas fa-store text-primary mb-3"
                                        style={{ fontSize: "4rem" }}
                                    ></i>
                                    <h2 className="fw-bold text-primary">Cadastro Empresa</h2>
                                    <p className="text-muted">
                                        Cadastre sua empresa e comece a receber clientes
                                    </p>
                                </div>

                                <form id="cadastroEmpresaForm">
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="nomeFantasia" className="form-label">
                                                <i className="fas fa-store me-2"></i>Nome Fantasia
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="nomeFantasia"
                                                name="nomeFantasia"
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="cnpj" className="form-label">
                                                <i className="fas fa-id-card me-2"></i>CNPJ
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="cnpj"
                                                name="cnpj"
                                                placeholder="00.000.000/0000-00"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="email" className="form-label">
                                                <i className="fas fa-envelope me-2"></i>E-mail
                                            </label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                id="email"
                                                name="email"
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="telefone" className="form-label">
                                                <i className="fas fa-phone me-2"></i>Telefone
                                            </label>
                                            <input
                                                type="tel"
                                                className="form-control"
                                                id="telefone"
                                                name="telefone"
                                                placeholder="(11) 99999-9999"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="tipoServico" className="form-label">
                                            <i className="fas fa-tags me-2"></i>Tipo de Serviço
                                        </label>
                                        <select
                                            className="form-control"
                                            id="tipoServico"
                                            name="tipoServico"
                                            required
                                        >
                                            <option value="">Selecione o tipo de serviço</option>
                                            <option value="Beleza e Estética">Beleza e Estética</option>
                                            <option value="Saúde e Bem-estar">Saúde e Bem-estar</option>
                                            <option value="Manutenção e Reparos">Manutenção e Reparos</option>
                                            <option value="Consultoria">Consultoria</option>
                                            <option value="Educação">Educação</option>
                                            <option value="Tecnologia">Tecnologia</option>
                                            <option value="Limpeza">Limpeza</option>
                                            <option value="Alimentação">Alimentação</option>
                                            <option value="Transporte">Transporte</option>
                                            <option value="Outros">Outros</option>
                                        </select>
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="descricao" className="form-label">
                                            <i className="fas fa-align-left me-2"></i>Descrição dos Serviços
                                        </label>
                                        <textarea
                                            className="form-control"
                                            id="descricao"
                                            name="descricao"
                                            rows="3"
                                            placeholder="Descreva brevemente os serviços oferecidos pela sua empresa"
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="senha" className="form-label">
                                                <i className="fas fa-lock me-2"></i>Senha
                                            </label>
                                            <input
                                                type="password"
                                                className="form-control"
                                                id="senha"
                                                name="senha"
                                                minLength="6"
                                                required
                                            />
                                            <div className="form-text">Mínimo de 6 caracteres</div>
                                        </div>

                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="confirmarSenha" className="form-label">
                                                <i className="fas fa-lock me-2"></i>Confirmar Senha
                                            </label>
                                            <input
                                                type="password"
                                                className="form-control"
                                                id="confirmarSenha"
                                                name="confirmarSenha"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 py-3 mb-3"
                                    >
                                        <i className="fas fa-store me-2"></i>
                                        Cadastrar Empresa
                                    </button>
                                </form>

                                <div className="text-center">
                                    <p className="text-muted mb-0">
                                        Já tem uma conta?
                                        <Link
                                            to="/loginEmpresa"
                                            className="text-primary text-decoration-none fw-bold"
                                        >
                                            Faça login aqui
                                        </Link>
                                    </p>
                                </div>

                                <hr className="my-4" />

                                <div className="text-center">
                                    <p className="text-muted mb-0">
                                        É um cliente?
                                        <Link
                                            to="/cadastroCliente"
                                            className="text-primary text-decoration-none fw-bold"
                                        >
                                            Cadastre-se como cliente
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

export default CadastroEmpresa;
