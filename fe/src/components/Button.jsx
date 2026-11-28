function Button({text,onClick}){
    return (
        <>
            <button
            type="button"
            onClick={onClick} 
            className="bg-red-300 w-20 h-10 text-center m-2  text-sm rounded cursor-pointer hover:bg-green-300">
                {text}
            </button>
        </>
    )
}

export default Button;