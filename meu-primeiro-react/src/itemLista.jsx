import React from "react";

const ItemLista = ({ItemLista, listaMercado, setListaMercado}) => {
    const removerProd = () => {
        const novaLista = [...listaMercado]
        const listaFiltrada = novaLista.filter((prod)=> prod !== ItemLista);

        setListaMercado(listaFiltrada)
    };

    return(
          <li>
            <p> {ItemLista.nome} </p>
            <p> {ItemLista.preco} </p>
            <button onClick={()=> removerProd()} >Excluir</button>
          </li>
    );
};

export default ItemLista;