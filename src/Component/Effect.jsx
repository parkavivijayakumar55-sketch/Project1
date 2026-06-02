import React from 'react'
import { useState,useEffect } from 'react';
const Effect=()=>{
    const[Books,setBooks]=useState('Art Of Being Alone');
    // const changeBook=()=>{
    //     setBooks('Be Strangers Again')
    // }

  return (
    <div>
        <h1>Effect Component</h1>
        {Books}
        <button onClick={()=>setBooks('Be Strangers Again')}> Change Books</button>
    </div>
  )
}


export default Effect