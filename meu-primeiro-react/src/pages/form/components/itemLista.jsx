
function ItemLista({props, listaUsuarios, setListaUsuarios}) {

    const removerUsuario = () => {
        const novaLista = [...listaUsuarios]
        const listaFiltrada = novaLista.filter((itemAtual)=> itemAtual !== props);

        setListaUsuarios(listaFiltrada);
    }

    return(
        <li>
            <div className="container-li">
                <div className="foto-usuario" >
                    <i class="fa-solid fa-circle-user"></i>
                </div>
                <div className="container-inf" >
                    <p className="item-nome" >{props.nome}</p>
                    <p className="item-email" >{props.email}</p>
                    <p className="item-idade" >{props.idade} anos</p>
                </div>
            </div>

            <button onClick={()=> removerUsuario()} ><i class="fa-solid fa-trash"></i></button>
        </li>
    );

}

export default ItemLista;