import { useNavigate } from "react-router-dom";
function Log() {
  const Route = useNavigate();

  const logFun = () => {
    localStorage.setItem('refresh','parkavi')
    Route('/Home');
  };

  return (
    <>
     <h1>Login</h1>

      <button className="btn btn-success" onClick={()=>logFun()}>Login</button>
    </>
  );
}

export default Log;