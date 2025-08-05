import React, { useState } from 'react'
interface Props{
    children: string
    maxChar ?: number
}
const Extendable = ({children,maxChar=80.}:Props) => {
    const [ext,setExt]=useState(false)
    if (children.length<=maxChar) return <p>{children}</p>

    const text = ext ? children: children.substring(0,maxChar)

    return <p>{text}...<button onClick={()=>setExt(!ext)}>{ext? "hide":"more"}</button></p>
}

export default Extendable
