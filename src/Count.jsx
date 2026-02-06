import { useState } from 'react'

export default function Count({ init }){
    //Use the props (init) to initialize the state count
    const [count, setCount] = useState(init)

    //increment the count when the count button is clicked
    const handleClick = () => setCount(count + 1)
    return (
        <>
            <button onClick={handleClick}>Count</button>
            <p>You have clicked {count} times</p>
        </>
    )
}