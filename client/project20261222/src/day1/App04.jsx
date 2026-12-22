import { useState } from "react";

function Subject(props) {
    return <>
        <h2>{props.subject}</h2>
    </>
}

function App() {
    let [toggle, setToggle] = useState(true);


    return <>
        {
            toggle ?
                <Subject subject="자바" /> :
                <Subject subject="리액트" />
        }
        <hr />
            <div style={{color: toggle?"blue":"orange", fontWeight:"bold"}}>{toggle ? "자바" : "리액트"}</div>
        <hr />
        <div>
            <button onClick={()=>setToggle(!toggle)}>클릭</button>
        </div>
    </>
}

export default App;