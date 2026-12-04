import { useRef, useState } from "react";
import ItemLista from "./itemLista"; // chama o componente //

function App() {
  // const listaUsuarios = ['pedro', 'joao']
  // listaUsuarios = []

  let [listaUsuarios, setListaUsuarios] = useState([

  ]); // setListaMercado([]) acessar o array principal //

  console.log(listaUsuarios);

  // hook
  // useState - cria uma variavel de estado
  // ele não retorna uma informação, retorna o array [variavel, função]
  // useRef 

  const inputNome = useRef();
  const inputEmail = useRef();
  const inputIdade = useRef();

  const addUsuario = () => {

    const usuarioNome = inputNome.current.value;
    const usuarioEmail = inputEmail.current.value;
    const usuarioIdade = inputIdade.current.value;
    const novaLista = [...listaUsuarios]; // cria o array com tudo do outro //

    const usuario = {
      nome: usuarioNome,
      email: usuarioEmail,
      idade: usuarioIdade
    };    

    if(!usuarioNome == '' && !usuarioEmail == '' && !usuarioIdade <= 0){

      novaLista.push(usuario); // adiciona o item //
      setListaUsuarios(novaLista); // vai alterar o array todo //
      console.log('Pessoa adicionada com sucesso!');

    }else{
      console.log('Error');
      window.alert('[ERROR] Digite algo...');
    };

    inputNome.current.value = '';
    inputEmail.current.value = '';
    inputIdade.current.value = '';
  };

  return (
    <div className="grid-container">

      <main>

        <h1>Lista de Usuarios</h1>        

        <form method="post" autoComplete="on" >
          <input ref={inputNome} type="text" required placeholder="Digite o nome..."  />
          <input ref={inputEmail} type="email" required placeholder="Digite o Email..." />
          <input ref={inputIdade} type="number" required placeholder="Digite a idade..."/>

          <input type="submit" value="Cadastrar" onClick={()=> addUsuario()} />
        </form>

        <section className="container-lista" >

          {listaUsuarios.length > 0? <ul>

            {listaUsuarios.map((item, index)=> <ItemLista key={index} ItemLista={item} listaUsuarios={listaUsuarios} setListaUsuarios={setListaUsuarios} />)}

          </ul>: <p>Nenhum usuario ainda...</p> }

        </section>

      </main>

    </div>
  );
}

export default App;
