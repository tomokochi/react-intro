import { useState } from 'react'

export default function SwitchImage({ defaultSrc, newSrc, alt}){
    const [current, setCurrent] = useState(defaultSrc)

    const handleEnter = () => setCurrent(newSrc)
    const handleLeave = () => setCurrent(defaultSrc)

    return (
        <img src={current} alt={alt} onMouseEnter={handleEnter} onMouseLeave={handleLeave} />
    )
}