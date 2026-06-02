import { useEffect, useState } from "react";

function Api() {
    const [data, setData] = useState([]);

    const callAPI = () => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(response => response.json())
            .then(json => setData(json))
    }

    useEffect(() => {   
        callAPI();
    }, [])
    return (
        <>
        <h1>API Component</h1>
        <ul>
            {data.map((item:any) => <li key={item.id}>{item.title}</li>)}
        </ul>   
        </>
    )
}

export default Api