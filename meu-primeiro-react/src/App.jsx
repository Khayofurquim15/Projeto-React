import { useRef, useState } from "react";
import ItemLista from "./itemLista";

function App() {
  // const listaMercado = ['banana', 'arroz']
  // listaMercado = []

  let [listaMercado, setListaMercado] = useState([

  ]); // setListaMercado([]) acessar o array

  console.log(listaMercado);

  // hook
  // useState - cria uma variavel de estado
  // ele não retorna uma informação, retorna o array [variavel, função]

  // useRef 

  const inputNome = useRef();
  const inputPreco = useRef();

  const addProduto = () => {
    const prodNome = inputNome.current.value;
    const prodPreco = inputPreco.current.value;

    const produto = {
      nome: prodNome,
      preco: prodPreco
    };    

    const novaLista = [...listaMercado]; // cria o novo array //
    novaLista.push(produto); // adiciona o item //
    console.log(novaLista);

    setListaMercado(novaLista); // vai alterar o array todo //
    
    inputNome.current.value = '';
    inputPreco.current.value = '';
  };

  return (
    <>

      <h1>Lista de Mercdo</h1>

      <input ref={inputNome} type="text" placeholder="Digite um item..." />
      <input ref={inputPreco} type="number" placeholder="Digite o preço..." step={0.01} />

      <button onClick={()=> addProduto()} >Adicionar</button>

      {listaMercado.length > 0? <ul>
          {listaMercado.map((item, index)=> <ItemLista key={index} ItemLista={item} listaMercado={listaMercado} setListaMercado={setListaMercado} />)}
        </ul>: <p>Nenhum produto ainda...</p> }

    </>
  );
}

export default App;
