// Questa componente richiede una props "slogan"

export default function Logo(props) {

    const stile = {
        padding: "1rem",
    }

    const slogan = props.slogan
    const sottotesto = props.sottotesto

    const messaggioAlternativo = "Testo mancante!"

    return (
        <figure>
            <img src="/logo.png" alt="Logo" />
            <p className="prova" style={stile}>{props.slogan}</p>

            <p className="sottotesto">
                {sottotesto || messaggioAlternativo}
            </p>

        </figure >
    )
}