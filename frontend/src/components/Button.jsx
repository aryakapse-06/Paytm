export function Button({label, onClick}){
    return(
        <button onClick={onClick}
            type="button"
            className="w-full text-white bg-black rounded-md py-2">
                {label}

        </button>
    )
}