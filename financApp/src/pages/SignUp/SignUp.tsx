import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

function SignUp() {
  const navigate = useNavigate();

  // Estados para armazenar os valores dos campos
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Estados de controle
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Validação simples dos campos
  function validateForm() {
    if (name.trim().length < 3) {
      setError("O nome deve ter pelo menos 3 caracteres.");
      return false;
    }
    if (!email.includes("@")) {
      setError("Digite um e-mail válido.");
      return false;
    }
    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres.");
      return false;
    }
    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return false;
    }
    setError("");
    return true;
  }

  // Ao enviar o formulário
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    // Simula cadastro (normalmente aqui iria uma chamada à API)
    setTimeout(() => {
      setLoading(false);
      alert("Cadastro realizado com sucesso!");
      navigate("/login");
    }, 1500);
  }

  return (
    <Container>
      <Logo
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        alt="Logo"
      />

      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Nome completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Input
          type="password"
          placeholder="Confirmar senha"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {error && <ErrorText>{error}</ErrorText>}

        <Button type="submit" disabled={loading}>
          {loading ? "Cadastrando..." : "Cadastrar"}
        </Button>

        <SmallText onClick={() => navigate("/login")}>
          Já tem uma conta? Acesse!
        </SmallText>
      </Form>
    </Container>
  );
}

export default SignUp;

// ====================== ESTILOS ======================
const Container = styled.div`
  background-color: #f3f6ff;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const Logo = styled.img`
  width: 120px;
  margin-bottom: 30px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 280px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 14px;
`;

const Button = styled.button`
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 8px;
  background-color: #3b4ce0;
  color: white;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
  transition: 0.3s;

  &:disabled {
    background-color: #aaa;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    background-color: #2f3dc0;
  }
`;

const ErrorText = styled.p`
  color: red;
  font-size: 13px;
  text-align: center;
`;

const SmallText = styled.p`
  margin-top: 10px;
  font-size: 13px;
  color: #333;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;
