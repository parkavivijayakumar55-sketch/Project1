import { Component } from "react";
import Log from "./Log";

type LifeCycleChildProps = {
    name: string;
};

export default class LifeCycleChild extends Component<LifeCycleChildProps>{
    constructor(prop: LifeCycleChildProps){
        super(prop)
        console.log("Child constructor");    

    }

    componentDidMount() {
        console.log("Child componentDidMount");
    }

    shouldComponentUpdate() {
        console.log("Child shouldComponentUpdate");
        return true
    }

    componentDidUpdate() {
        console.log("Child componentDidUpdate");

    }

    render() {
        console.log("Child render");
        return(
            <>
                <h1>Life Cycle Child</h1>
                <p>Child Name - {this.props.name}</p>
            </>
        )
        
    }
}