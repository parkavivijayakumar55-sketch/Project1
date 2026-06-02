import { Component } from "react";
type MyState = {
    name: string;
    age: number;
}

class Home extends Component<{}, MyState> {
    constructor(props:any){
        super(props);

        this.state = {
            name: 'parkavi',
            age: 1
        }
    }
    

    render() {
        return(
            <>
                <h1>Home</h1>
                <p>{this.state.name}</p>
                <p>{this.state.age}</p>
            </>
        )
    }
}

export default Home;