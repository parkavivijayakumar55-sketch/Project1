import React from 'react'

const Form = () => {
    return (
        <div>Form Validation
            <label>Name :</label>
            <input type='text' id='User Name' placeholder='Enter Your UserName'></input><br></br><br></br>
            <label>Department :</label>
            <input type='text' id='User Name' placeholder='Department'></input><br></br><br></br>

            <label>Age :</label>
            <input type='text' id='User Name' placeholder='Age'></input><br></br><br></br>

            <button>Submit</button>

        </div>
    )
}

export default Form