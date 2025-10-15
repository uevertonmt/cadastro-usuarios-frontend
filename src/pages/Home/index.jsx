import "./style.css";
//importar o icone da lixeira que esta na pasta assets com o nome de lixeira.sng
import Lixeira from "../../assets/Lixeira.png";
//importar api.js
import api from "../../services/api";
//importar so useeffect e useState do react
import { useEffect, useState, useRef } from "react";

function Home() {
  //criar um estado para armazenar os usuarios
  const [users, setUsers] = useState([]);

  //criar uma funcao para buscar os usuarios na api
  async function fetchUsers() {
    try {
      //chamar a api para buscar os usuarios
      const DadosDoBanco = await api.get("/usuarios");
      setUsers(DadosDoBanco.data);
    } catch (error) {
      //mostrar o erro no console
      console.error("Erro ao buscar usuários:", error);
    }
  }

  //criar uma referencia para o input de nome
  const nomeInputRef = useRef();
  const idadeInputRef = useRef();
  const emailInputRef = useRef();

  //criar uma funcao para cadastrar um novo usuario e nao deixar criar usuarios com campos vazios
  async function handleAddUser(event) {
    event.preventDefault();

    const nome = nomeInputRef.current.value;
    const idade = idadeInputRef.current.value;
    const email = emailInputRef.current.value;

    if (!nome || !idade || !email) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    try {
      //adicionar o novo usuario na api
      await api.post("/usuarios", {
        name: nome,
        age: idade,
        email: email,
      });

      //limpar os campos do formulario
      nomeInputRef.current.value = "";
      idadeInputRef.current.value = "";
      emailInputRef.current.value = "";

      //atualizar a lista de usuarios
      fetchUsers();
    } catch (error) {
      console.error("Erro ao adicionar usuário:", error);
    }
  }

  //funçao para apagar usuario
  async function handleDeleteUser(id) {
    try {
      await api.delete(`/usuarios/${id}`);
      //atualizar a lista de usuarios
      fetchUsers();
    } catch (error) {
      console.error("Erro ao deletar usuário:", error);
    }
  }

  //usar o useEffect para chamar a funcao fetchUsers quando o componente for montado
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container">
      <form onSubmit={handleAddUser}>
        <h1>Cadastro de Usuários</h1>
        <input type="text" placeholder="Nome" ref={nomeInputRef} />
        <input type="number" placeholder="Idade" ref={idadeInputRef} />
        <input type="email" placeholder="Email" ref={emailInputRef} />

        <button type="submit">Cadastrar</button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <p>
              nome: <span> {user.name}</span>
            </p>
            <p>
              idade: <span> {user.age} </span>
            </p>
            <p>
              email: <span> {user.email}</span>
            </p>
          </div>

          <div>
            <button
              onClick={() => handleDeleteUser(user.id)}
              className="delete-button"
            >
              <img src={Lixeira} alt="" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
