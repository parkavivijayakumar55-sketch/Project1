import { useNavigate } from "react-router-dom"

function Sidemenu() {
    const route = useNavigate()

    const routeFun =(type:any) =>{
        if(type == 1){
        route('/home')
        }
        else {
            route('/footer')
        }
    }
    return (
        <>
            <span onClick={()=>routeFun(1)} style={{cursor:"pointer"}} className="me-4">Home</span>
            <span onClick={() => routeFun(2)} style={{ cursor: "pointer" }} className="me-4">Footer</span>
            <span onClick={() => routeFun(3)} style={{ cursor: "pointer" }} className="me-4">lifecycle</span>
            <span onClick={() => routeFun(4)} style={{ cursor: "pointer" }} className="me-4">myhooks</span>
            <span onClick={() => routeFun(5)} style={{ cursor: "pointer" }} className="me-4">usecontext</span>
            <span onClick={() => routeFun(6)} style={{ cursor: "pointer" }} className="me-4">api</span>
            <span onClick={()=>routeFun(7)} style={{ cursor: "pointer" }} className="me-4">UserContext</span>



        </>
    )
}

export default Sidemenu