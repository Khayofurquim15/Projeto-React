import React from "react";

const ItemLista = ({ItemLista, listaUsuarios, setListaUsuarios}) => {
    const removerUsuario = () => {
        const novaLista = [...listaUsuarios]
        const listaFiltrada = novaLista.filter((prod)=> prod !== ItemLista);

        setListaUsuarios(listaFiltrada)
    };

    return(
          <li>
            <div className="container" >
                <p> {ItemLista.nome} </p>
                <p className="item-email" > {ItemLista.email} </p>
            </div>
            
            <p> Idade: {ItemLista.idade}</p>
            <button onClick={()=> removerUsuario()} >Excluir</button>
          </li>
    );
};

export default ItemLista;