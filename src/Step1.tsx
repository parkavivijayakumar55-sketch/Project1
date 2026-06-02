import { useState } from "react"
// @ts-ignore: suppress missing module/type declaration for Step2 during development
import Step2 from "./Step2"
import UserContext from "./Usercontext"

function Step1(){
    const [state, setState] = useState("Naveen pv")
    return(
        <>
        <UserContext.Provider value={state}>      
            <h1>Step 1 Component</h1>
            <Step2></Step2>
        </UserContext.Provider>
        </>
    )
}

export default Step1