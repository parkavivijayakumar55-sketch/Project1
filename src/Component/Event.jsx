import React from 'react'

const Event = () => {
    const sum=(a,b)=>{
 alert("Button clicked!!")
    document.write(a+b)
    }
   
  return (

    <div>
        <button onClick={()=>sum(10,20)}>Click me</button>
    </div>
  )
}

export default Event