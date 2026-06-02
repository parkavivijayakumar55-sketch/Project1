import React from 'react'
import props1 from './props1'
import proper from './props1'
const props = () => {
  return (
    <div>
      <props1 frame={"React"} text={"she got first place in React test"}> her Name is prasi</props1><br></br>
      <props1 frame={"Python"} text={"she got first place in React test"}> her name is Parkavi</props1><br></br>
      <props1 frame={"java"} text={"she got first place in React test"}> her name is lathika </props1><br></br>
      <button onClick={btn}>Change Me</button><br></br>
      
      <props1 > She is a Developer</props1><br></br>
      <props1 > Intermediate</props1><br></br>
      <props1 > Beginer</props1><br></br>
    </div>
  )
}

export default props