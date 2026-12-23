import { useState, useRef } from "react";

export default function App() {
    let letNum = 1;
    let [num, setNum] = useState(1);
    let refNum = useRef(1);

    let refId = useRef("");
    let [id,setId] = useState("");

    return <>
        <div>일반변수 : {letNum}</div>
        <div>State : {num}</div>
        <div>Ref : {refNum.current}</div>
        <hr />
        <button onClick={() => {
            console.log(++letNum);
        }}>일반변수 +1</button>
        <button onClick={() => {
            setNum(++num);
        }}>State +1</button>
        <button onClick={() => {
            console.log(++(refNum.current))
        }}>Ref +1</button>

        <hr />

        <input ref={refId} />
        <button onClick={() => {
            console.log(refId.current.value);
        }}>클릭</button>

        <hr />

        <input value={id} onChange={(e) => {
            setId(e.target.value);
        }}/>
        <button onClick={() => {
            console.log(id);
        }}>클릭</button>
    </>
}