import { Navigate, Route, Routes } from "react-router-dom"
import Log from "./Component/Log";
import Home from "./Home";
import Footer from "./Component/Footer";
import Layout from "./Layout";
import AuthGuard from "./Component/AuthGuard";
import ListRendering from "./ListRendering";
import Controlled from "./Component/Controlled";
import UnControlled from "./Component/UnControlled";
import LifeCycleParent from "./Component/LifeCycleParent";
import Curd from "./Component/Curd";
import Step1 from "./Step1";
import Api from "./Api";
import FunParent from "./FunParent";
import UserContext from "./Usercontext";

function MyRoutes() {

    return (
        <>
            <Routes>
                <Route element={<AuthGuard />}>
                    <Route path="/" element={<Layout></Layout>}>
                        <Route index element={<Navigate to="/login" />}></Route>
                        <Route path="home" element={<Home></Home>}></Route>
                        <Route path="footer" element={<Footer></Footer>}></Route>
                        <Route path="list-rendering" element={<ListRendering></ListRendering>}></Route>
                        <Route path="controlled" element={<Controlled></Controlled>}></Route>
                        <Route path="uncontrolled" element={<UnControlled></UnControlled>}></Route>
                        <Route path="curd" element={<Curd></Curd>}></Route>
                        <Route path="life-cycle" element={<LifeCycleParent></LifeCycleParent>}></Route>
                        <Route path="logout" element={<Log></Log>}></Route>
                        <Route path="myRoutes" element={<MyRoutes></MyRoutes>}> </Route>
                        <Route path="funParent" element={<FunParent></FunParent>}></Route>  
                        <Route path="usecontext" element={<Step1></Step1>}></Route>
                        <Route path="api" element={<Api></Api>}></Route>
                        <Route path="userContext" element={<UserContext value={undefined}></UserContext>} ></Route>
                    </Route>
                </Route>

                {/* <Route index element={<Navigate to="/login" />}></Route> */}
                <Route path="login" element={<Log></Log>}></Route>
            </Routes>
        </>
    )
}

export default MyRoutes