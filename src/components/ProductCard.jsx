// item è un {oggetto} con title e src

export default function ProductCard({ nome, img, type, time }) {

    // const nome = props.nome
    // const img = props.img
    // const type = props.type
    // const time = props.time

    // const { nome, img, type, time } = props

    return <div className="prod-card">
        {img && <img src={img} alt={nome} />}
        <h3>{nome}</h3>
        {(type && time) ? <p>Pasta {type} - Cottura {time} minuti</p> : null}
    </div>
}