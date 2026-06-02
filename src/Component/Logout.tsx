import { useNavigate } from "react-router-dom"

function Logout(){
    const route=useNavigate()
    const LogoutFun=()=>{
        localStorage.removeItem('refresh')
        route('login')

    }

    return(
        <>
        <button onClick={()=>LogoutFun()} className="btn btn-success">logout</button>
        </>
    )
}
export default Logout