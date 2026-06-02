import { PureComponent, type ReactNode } from "react";
import Log from "./Log";
import LifeCycleChild from "./LifeCycleChild";
import FunRender from "../FunRender";

interface State {
    count: number;
    userName: string;
}

export default class LifeCycleParent extends PureComponent<{}, State> {
    constructor(props: any) {
        super(props)
        console.log("parent constructor");
        this.state = {
            count: 0,
            userName: 'Unknown'
        }
    }
    myTimer: any = ''

    componentDidMount() {
        console.log("parent componentDidMount");
        this.myTimer = setInterval(() => {
            console.log('Called');
        }, 1000)
    }

    shouldComponentUpdate() {
        console.log("parent shouldComponentUpdate");
        return true
    }

    componentDidUpdate() {
        console.log("parent componentDidUpdate");

    }
    componentWillUnmount(): void {
        console.log("componentWillUnmount");
        clearInterval(this.myTimer)
    }

    render() {
        const countFun = () => {
            this.setState({
                count: this.state.count + 1
            })
        }

        // const changeName = () => {
        //     this.setState({
        //         userName: 'Naveen pv'
        //     })
        // }

        console.log("parent render");
        return (
            <>
                <h1>Life Cycle Parent</h1>
                <p>Count - {this.state.count}</p>
                <button className="btn btn-success" onClick={() => countFun()}>Add</button>
                {/* <LifeCycleChild></LifeCycleChild> */}
                <button className="btn btn-primary" onClick={() => this.setState({ userName: 'parkavi' })}>Change Name</button>
                <FunRender name={this.state.userName}></FunRender>
                <hr/>
            </>
        )

    }
}