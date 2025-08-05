import { useState } from "react";
import { AiFillHeart,AiOutlineHeart } from "react-icons/ai";
interface Props{
    onSelect : ()=>void;
}
const Like = ({onSelect}:Props) => {
    const [status ,setStatus]=useState(false)
  
    
    if (status) return <AiFillHeart color="red" size={60} onClick={()=>{setStatus(false);onSelect();}}/>
    return <AiOutlineHeart size={60} onClick={()=>{setStatus(true);onSelect();}}/>
    
  
}

export default Like
