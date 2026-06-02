import React from 'react'
import{useState, useEffect} from 'react'
const Hook = () => {
    const[Book,setBook]=useState('Art of Being Alone');
    const changeBook=()=>{
setBook('Stranger Things');
    }
  return (
    <div>
        {Book}
        <button onClick={changeBook}>Change Book</button>
    </div>
  
  )
}

export default Hook