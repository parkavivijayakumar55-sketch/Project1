import React from 'react'

const props1 = ({frame,text,children}) => {
  return (
    <div>
      <h1>{frame} Stream {text}{children}</h1>
    </div>
  )
}
const proper =({children})=>{
    <div>
        <h1>{children}</h1>
    </div>
}
export default props1 