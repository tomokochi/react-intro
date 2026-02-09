export default function List({ src }){
    const sorted = [...src].sort((m, n) => m.price - n.price)
    return (
        <ul>
            {
                sorted.map(elem => (
                    <li key={elem.isbn}>{elem.title}, ${elem.price}</li>
                ))
            }
        </ul>
    )
}