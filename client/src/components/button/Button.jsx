const Button = ({ onclick, label, type}) => {
    return (
        <button type={type} onClick={onclick} >
            {label}
        </button>
    );  
}
export default Button; 