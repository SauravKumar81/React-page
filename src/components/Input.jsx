export const Input = ({

    disabled,
    children,
    onClick,
    type,
    placeholder
}) => {
    return <>
    <span onClick={onClick}  className={`m-9 text-4xl px-2 py-2
         text-white cursor-pointer bg-blue-500`}>
        {children}
        <input type={type} placeholder={placeholder} 
        className="bg-blue-500 outline-none "></input>

    </span>
    </>

}