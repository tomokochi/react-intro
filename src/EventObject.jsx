export default function EventObject(){
    const handleClick = event => console.log(event)
    return (
        <button onClick={handleClick}>Click Me!</button>
    )
}