
interface Props{
    text : string;
    onClose :()=>void;
}


const Alert = ({text , onClose} : Props) => {
  return (
    <div className="alert alert-primary alert-dismissible fade show" >
        {text}
        <button type="button" className="btn-close" onClick={onClose} data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  )
}

export default Alert
