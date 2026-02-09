export default function Message({message, underline}){
    const messageStyle = {
        textDecoration: "underline"
    }
    return (
        <div style={underline ? messageStyle : {}}>{message}</div>
    )
}