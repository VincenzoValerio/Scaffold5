import Logo from "./Logo";
import linksObjects from "../data/header.link"

export default function AppHeader() {

    const links = linksObjects.map(elemento => {

        const classi = elemento.isActive ? "active" : ""

        return <li key={elemento.id}><a href={elemento.url} className={classi}>{elemento.text}</a></li>

    })

    return (
        <header>
            <Logo slogan="titolone" sottotesto="testo corsivo" />
            <nav>
                <ul>
                    {links}
                </ul>
            </nav>
        </header>
    )
}