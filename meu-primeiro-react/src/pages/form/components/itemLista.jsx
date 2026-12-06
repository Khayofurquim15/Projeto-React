
function ItemLista({props, listaUsuarios, setListaUsuarios}) {

    const removerUsuario = () => {
        const novaLista = [...listaUsuarios]
        const listaFiltrada = novaLista.filter((itemAtual)=> itemAtual !== props);

        setListaUsuarios(listaFiltrada);
    }

    return(
        <li>
            <div className="foto-usuario" >
                Imagem
            </div>

            <div className="container" >
                <p>{props.nome}</p>
                <p>{props.email}</p>
                <p>{props.idade} anos</p>
            </div>

            <button onClick={()=> removerUsuario()} >Excluir</button>
        </li>
    );

}

export default ItemLista;