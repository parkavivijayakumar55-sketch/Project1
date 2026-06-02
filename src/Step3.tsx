import React, { useContext, createContext } from "react"
const UserContext = createContext<string | null>(null)
function Step3(){
    const userContextValue = useContext(UserContext)
    console.log(userContextValue)
    return (
        <div>
            <h1>Step 3 Component</h1>
            <p>step 1 pass data - {String(userContextValue)}</p>
        </div>
    )
}

export default Step3