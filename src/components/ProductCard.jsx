// item è un {oggetto} con title e src

import { useState } from "react"

export default function ProductCard({ nome, img, type, time }) {

    // const nome = props.nome
    // const img = props.img
    // const type = props.type
    // const time = props.time

    // const { nome, img, type, time } = props

    const [isOpen, setIsOpen] = useState(false)

    function expandCard() {
        setIsOpen(!isOpen)
    }

    return <div className="prod-card">
        {img && <img onClick={expandCard} src={img} alt={nome} />}
        <h3>{nome}</h3>
        {isOpen ? <p>Pasta {type} - Cottura {time} minuti</p> : null}
    </div>
}