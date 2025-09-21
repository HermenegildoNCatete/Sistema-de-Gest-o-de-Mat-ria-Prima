import { useState } from "react";
import { TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { api } from "../../config/auth";
import "./Cadastro.css";

const Cadastro = () => {
  const [nome, setNome] = useState("");
  const [dataNasc, setDataNasc] = useState("");
  const [email, setEmail] = useState("");
  const [passaword, setPassaword] = useState("");
  const navigate = useNavigate();
  const [mensagem, setMensagem] = useState({ type: "", sms: "" });

  const cadastroUser = async (e) => {
    e.preventDefault();

    await api
      .post("/usuario", { nome, dataNasc, email, passaword })
      .then((data) => {
        if (data.data.mensagem === "error") {
          return setMensagem({ type: "error", sms: "Erro ao criar o usuário" });
        }
        if (data.data.mensagem === "Sucesso") {
          return navigate("/login");
        }
      })
      .catch(() =>
        setMensagem({ type: "error", sms: "Erro ao criar o usuário" })
      );
  };

  return (
    <div className="cadastroContainer">
      <div className="cadastroLeft">
        <h2>Cadastro</h2>
        <p>Soluções sustentáveis para um futuro mais verde</p>
        <img src="/ecoEsf.JPG" alt="Logo Verde" />
      </div>

      <div className="cadastroRight">
        <form className="formCadastro" onSubmit={cadastroUser}>
          <TextField
            className="input"
            required
            label="Nome completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <TextField
            type="date"
            className="input"
            required
            label="Data de Nascimento"
            InputLabelProps={{ shrink: true }}
            value={dataNasc}
            onChange={(e) => setDataNasc(e.target.value)}
          />
          <TextField
            type="email"
            className="input"
            required
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            type="password"
            className="input"
            required
            label="Senha"
            value={passaword}
            onChange={(e) => setPassaword(e.target.value)}
          />

          {mensagem.sms && (
            <div className={`mensagem ${mensagem.type}`}>{mensagem.sms}</div>
          )}

          <button className="btnCadastrar" type="submit">
            Cadastrar-se
          </button>
          <p className="linkLogin">
            Já tens uma conta? <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Cadastro;