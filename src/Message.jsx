export default function Message(props){
    const messageStyle = {
        textDecoration: "underline"
    }
    return (
        <div style={props.underline ? messageStyle : {}}>{props.message}</div>
    )
}