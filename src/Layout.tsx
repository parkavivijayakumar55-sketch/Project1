import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidemenu from "./Sidemenu";
import Logout from "./Component/Logout";
import ListRendering from "./ListRendering";
import Increase from "./Increase";
import Curd from "./Component/Curd";
function Layout(){
    return(
        <>
        {/* <h1>Layout</h1> */}
                <Outlet></Outlet>

        <Header></Header>
        <Logout></Logout>
        <Sidemenu></Sidemenu>
        <ListRendering></ListRendering> 
        <Increase></Increase>
        {/* <Curd></Curd> */}
        
        </>
    )
}
export default Layout