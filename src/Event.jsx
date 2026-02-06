export default function Event({ type }) {
    // click event handler
    const current = () => {
        const date = new Date()

        //log current datetime depending on the type
        switch(type) {
            case 'date':
                console.log(date.toLocaleDateString())
                break
            case 'time':
                console.log(date.toLocaleTimeString())
                break
            default:
                console.log(date.toLocaleString())
                break        
        }
    }

    return (
        <>
         <button onClick={current}>Get Current Date Time</button>
        </>
    )
}