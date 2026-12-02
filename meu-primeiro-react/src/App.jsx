import { useRef, useState } from "react";
import ItemLista from "./itemLista";

function App() {
  // const listaUsuarios = ['pedro', 'joao']
  // listaUsuarios = []

  let [listaUsuarios, setListaUsuarios] = useState([

  ]); // setListaMercado([]) acessar o array

  console.log(listaUsuarios);

  // hook
  // useState - cria uma variavel de estado
  // ele não retorna uma informação, retorna o array [variavel, função]

  // useRef 

  const inputNome = useRef();
  const inputEmail = useRef();

  const addUsuario = () => {

    const usuarioNome = inputNome.current.value;
    const usuarioEmail = inputEmail.current.value;
    const novaLista = [...listaUsuarios]; // cria o novo array //

    const usuario = {
      nome: usuarioNome,
      email: usuarioEmail
    };    

    if(!usuarioNome == '' && !usuarioEmail == ''){
    novaLista.push(usuario); // adiciona o item //
    setListaUsuarios(novaLista); // vai alterar o array todo //
    console.log('Pessoa adicionada com sucesso!');

    }else{
      console.log('Error');
      window.alert('[ERROR] Digite algo...');
    };

    inputNome.current.value = '';
    inputEmail.current.value = '';
  };

  return (
    <>
      <h1>Lista de Usuarios</h1>        

      <main>

        <section className="container-form" >

          <input ref={inputNome} type="text" placeholder="Digite o nome..." />
          <input ref={inputEmail} type="email" placeholder="Digite o Email..." />

          <button onClick={()=> addUsuario()} >Adicionar</button>

        </section>

        <section className="container-lista" >

          {listaUsuarios.length > 0? <ul>
          {listaUsuarios.map((item, index)=> <ItemLista key={index} ItemLista={item} listaUsuarios={listaUsuarios} setListaUsuarios={setListaUsuarios} />)}
          </ul>: <p>Nenhum usuario ainda...</p> }

        </section>

      </main>

    </>
  );
}

export default App;
