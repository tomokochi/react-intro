export default function Filter({ src }){
    const lowPrice = src.filter(book => book.price < 50.00)
    return (
        <ul>
            {
            
                lowPrice.map(elem => (
                <li key={elem.isbn}>{elem.title}, ${elem.price}</li>
            ))}
        </ul>
    )
}