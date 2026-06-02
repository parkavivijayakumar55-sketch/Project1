import React from "react";


function FunRender(props:any) {
    console.log("Fun render");
    
    return (
        <>
        <h1>Fun Component</h1>
            <p>Parent Name - {props.name}</p>
  
        </>
    )
}

export default React.memo(FunRender)