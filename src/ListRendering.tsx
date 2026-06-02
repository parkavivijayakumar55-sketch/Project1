import { useState } from "react";

export default function ListRendering() {
    const [Data, setData] = useState(["person 1",
        "person 2",
        "person 3",
        "person 4",
        "person 5"]);
    const [myobj, setMyobj] = useState([
        { name: "parkavi ", age: 21, city: "chennai", status: "true" },
        { name: "preethi ", age: 17, city: "salem", status: "false" },
        { name: "prasidha ", age: 22, city: "namakal", status: "true" },
        { name: "safik", age: 13, city: "trichy", status: "false" },
        { name: "mathi", age: 15, city: "chennai", status: "false" }
    ])
    return (

        //         <hr/>
        // <h1>List Rendering</h1> </>
        // {/* {Data.map((value:any)=><p className={value==="person 3" &&'text-success' } >{value}</p>)} */}
        // {/* {myobj.map((value:any,index:any)=>
        <>

            {
                myobj.map((value: any, index: any) => {
                    return (
                        <>
                            {/* {value.age > 18 && {value.name}}>{value.name}{value.status && <span className="text-success">*</span>}</p>} */}
{value.age > 18 && (
  <p>
    {value.name}
    
    {value.status && (
      <span className="text-success">*</span>
    )}
  </p>
)}
                        </>
                    )
                }

                )
            }
        </>
    )
}





