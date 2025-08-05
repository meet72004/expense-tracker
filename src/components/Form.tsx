import React, { useRef } from "react";

const Form = () => {
    const refName= useRef<HTMLInputElement>(null)
    const refAge= useRef<HTMLInputElement>(null)
    const person= { name : '' , age : 0}
  return (
    
    <form onSubmit={(event)=>{
        event.preventDefault();
        if(refName.current !== null)
            person.name=refName.current.value
        if(refAge.current !== null)
            person.age=parseInt(refAge.current.value)
        console.log(person)
    }}>
      <div className="ms-3">
        <label htmlFor="a" className="form-label">
          Name
        </label>
        <input ref={refName} id="a" type="text" className="form-control" />
      </div>
      <div className="ms-3">
        <label htmlFor="b" className="form-label">age</label>
        <input ref={refAge} id="b" type="number" className="form-control" />
      </div>
      <button type="submit" className="btn btn-primary">submit</button> 
    </form>
  );
};

export default Form;
