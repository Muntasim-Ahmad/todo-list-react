import "../App.css";


const Button = ({ title = "click button", yebewani = () => { console.log("default case") }, bg, elementtt }) => {
    return (
        <div className="button" onClick={yebewani} style={{ backgroundColor: bg }}>
            {title}
            {elementtt}
        </div>
    )
}

export default Button;