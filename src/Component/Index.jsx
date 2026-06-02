import React from 'react'

const Tittle = ({framework}) => {
    const handleClick = (a,b) => {
        alert(`You clicked on ${framework} button!`)
        document.writeln(a,b)
    }
  return (
    <div>
        <h1>{framework}.Js</h1>
        <button onClick={() => handleClick(10,12)}>Click me</button>
    </div>
  )
}

export default Tittle

Tittle.jsx