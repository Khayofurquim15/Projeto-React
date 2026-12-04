import React from "react";
// um componente em React //

const ItemLista = ({ItemLista, listaUsuarios, setListaUsuarios}) => {
    const removerUsuario = () => {
        const novaLista = [...listaUsuarios]
        const listaFiltrada = novaLista.filter((prod)=> prod !== ItemLista);

        setListaUsuarios(listaFiltrada)
    };

    return(
          <li>
            <div className="container-principal">
                <div className="icone-usuario"><i className="fa-solid fa-circle-user"></i></div>
                <div className="container" >
                    <div>
                        <p>{ItemLista.nome} </p>
                                -
                        <p>{ItemLista.idade}</p>
                    </div>
                
                    <p className="item-email" > {ItemLista.email} </p>
                </div>
            </div>

            <button onClick={()=> removerUsuario()} >Excluir</button>
          </li>
    );
};

export default ItemLista; // exporta o componente //