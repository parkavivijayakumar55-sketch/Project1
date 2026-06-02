import { useState } from "react";

function Curd() {

    const [name, setName] = useState("")
    const [age, setAge] = useState("")
    const [course, setCourse] = useState("")
    const [batch, setBatch] = useState("")

    const [data, setData] = useState<
        { name: string; age: string; course: string; batch: string }[]>([])

    const [editIndex, setEditIndex] = useState<number | null>(null)

    const BtnAdd = () => {

        const newData = {
            name,
            age,
            course,
            batch
        }

        if (editIndex !== null) {

            const updatedData = [...data]

            updatedData[editIndex] = newData

            setData(updatedData)

            setEditIndex(null)

        } else {

            setData([...data, newData])
        }

        setName("")
        setAge("")
        setCourse("")
        setBatch("")
    }

    const editbtn = (index: number) => {

        setName(data[index].name)
        setAge(data[index].age)
        setCourse(data[index].course)
        setBatch(data[index].batch)

        setEditIndex(index)
    }

    const deletebtn = (indexToDelete: number) => {

        setData(
            data.filter((_, index) => index !== indexToDelete)
        )
    }

    return (
        <>
            <hr />

            <h1>CRUD Operation</h1>

            <label>Name</label>
            <input type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)}/>
            <br />
            <label>Age</label>
            <input type="text" placeholder="Enter Age" value={age} onChange={(e) => setAge(e.target.value)} />
            <br />
            <label>Course</label>
            <input type="text" placeholder="Enter Course" value={course} onChange={(e) => setCourse(e.target.value)} />
            <br />
            <label>Batch</label>
            <input  type="text" placeholder="Enter Batch" value={batch} onChange={(e) => setBatch(e.target.value)} />
            <br />
            <br />
            <button  onClick={BtnAdd}  className="btn btn-primary">{editIndex !== null ? "Update" : "Submit"}</button>
            <table className="table table-bordered mt-4">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Course</th>
                        <th>Batch</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((value, index) => (
                            <tr key={index}>
                                <td>{value.name}</td>
                                <td>{value.age}</td>
                                <td>{value.course}</td>
                                <td>{value.batch}</td>
                                <td>
                                    <button className="btn btn-secondary me-2" onClick={() => editbtn(index)}>Edit</button>
                                    <button className="btn btn-danger" onClick={() => deletebtn(index)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    )
}

export default Curd