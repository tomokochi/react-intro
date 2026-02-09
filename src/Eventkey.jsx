export default function Eventkey(){
    const handleKey = event => {
        if (event.ctrlKey && event.key === 'f'){
            alert('You have pressed control and f keys')
        }
    }
    return(
        <form>
            <label>
                Name:
                <input type="text" size="20" onKeyDown={handleKey} />
            </label>
        </form>
    )
}