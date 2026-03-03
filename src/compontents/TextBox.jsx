export default function TextBox({title, placeholder,value, type, setvalue}) {
    return (
        <div>
            <label for={title} className="form-label">{title}</label>
            <input type={type} className="form-control" id={title} placeholder={placeholder}
            value={value} onChange={(e)=>setvalue(e.target.value)}></input>
        </div>
    )
}