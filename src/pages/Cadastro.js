import { useState } from "react";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function Cadastro() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleCadastro = async () => {
    setMensagem("");

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );

      const user = userCredential.user;

      await setDoc(doc(db, "usuarios", user.uid), {
        email,
        nome,
        sobrenome,
        dataNascimento,
        uid: user.uid,
      });

      setMensagem("Usuário cadastrado com sucesso!");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setMensagem("Este e-mail já está cadastrado.");
      } else {
        setMensagem("Erro ao cadastrar: " + error.message);
      }
    }
  };

  return (
    <div>
      <h1>Cadastro</h1>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <input
        type="password"
        placeholder="Senha"
        onChange={(e) => setSenha(e.target.value)}
      />
      <br />

      <input
        placeholder="Nome"
        onChange={(e) => setNome(e.target.value)}
      />
      <br />

      <input
        placeholder="Sobrenome"
        onChange={(e) => setSobrenome(e.target.value)}
      />
      <br />

      <input
        type="date"
        onChange={(e) => setDataNascimento(e.target.value)}
      />
      <br />

      <button onClick={handleCadastro}>Cadastrar</button>

      <p>{mensagem}</p>
    </div>
  );
}