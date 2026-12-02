import React from "react";

const ItemLista = ({ItemLista, listaUsuarios, setListaUsuarios}) => {
    const removerUsuario = () => {
        const novaLista = [...listaUsuarios]
        const listaFiltrada = novaLista.filter((prod)=> prod !== ItemLista);

        setListaUsuarios(listaFiltrada)
    };

    return(
          <li>
            <p> {ItemLista.nome} </p>
            <p> {ItemLista.email} </p>
            <p> {ItemLista.idade} </p>
            <button onClick={()=> removerUsuario()} >Excluir</button>
          </li>
    );
};

export default ItemLista;