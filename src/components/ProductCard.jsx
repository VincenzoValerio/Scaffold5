// item è un {oggetto} con title e src

export default function ProductCard(props) {

    const nome = props.nome
    const img = props.img
    const type = props.type
    const time = props.time

    return (
        <div className="prod-card">
            {img && <img src={img} alt={nome} />}
            <h3>{nome}</h3>
            <p>{type} {time}</p>
        </div>
    )
}