import './style.css';
import ItemLista from './components/itemLista';
import { useRef, useState } from 'react';

function App() {

  let [listaUsuarios, setListaUsuarios] = useState([]);

  const inputNome = useRef();
  const inputEmail = useRef();
  const inputIdade = useRef();

  const addUsuario = () => {

    const usuario = {
      id: Date.now(),
      nome: inputNome.current.value,
      email: inputEmail.current.value,
      idade: inputIdade.current.value
    };

    if(inputNome.current.value !== '' && inputEmail.current.value !== '' && inputIdade.current.value !== ''){
      const novaLista = [...listaUsuarios]
      novaLista.push(usuario)
      setListaUsuarios(novaLista)
    }else{
      window.alert('[ERROR]... Digite corretamente!')
      console.log('[ERROR]')
    }

    console.log(listaUsuarios)

    inputNome.current.value = '';
    inputEmail.current.value = '';
    inputIdade.current.value = '';
  }

  return (
    <div className="container">

      <main>

        <h1>Cadastro de Usuarios</h1>
        <div className='container-form' >

            <input ref={inputNome} type="text" name='nome' placeholder='Nome...' />
            <input ref={inputEmail} type="email" name="email" placeholder='Email...' />
            <input ref={inputIdade} type="number" name="idade" placeholder='Idade...'/>

            <button onClick={()=> addUsuario()} >Cadastrar</button>
        </div>

        <div className='lista-info' >
          <p>Usuarios {listaUsuarios.length}</p>
        </div>

        {listaUsuarios.length > 0? <ul className='container-lista' >

          {listaUsuarios.map((user, index) => (
            <ItemLista key={index} props={user} listaUsuarios={listaUsuarios} setListaUsuarios={setListaUsuarios} />
          ))}
          
        </ul>: <p>Nenhum usuario ainda...</p> }

      </main>

    </div>
    
  );
}

export default App;
