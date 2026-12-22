import { useRef, useState } from "react";

function App() {
    let [list, setList] = useState(["자바", "오라클", "HTML"]);
    let subjectRef=useRef("");
    let [subject, setSubject] = useState("");
    return <>
        <h2>과목 목록</h2>
        <hr />
        <ul>
            {list.map(item => <li key={item}>{item}</li>)}
        </ul>
        <hr />
        <input ref={subjectRef} placeholder="과목입력" />
        <button onClick={() => {
            setList([...list, subjectRef.current.value]);
            subjectRef.current.value = "";
            subjectRef.current.focus();
        }}>추가</button>
        <hr />
        <input value={subject} onChange={(e) => {
            setSubject(e.target.value);
        }} placeholder="과목입력" />
        <button onClick={() => {
            setList([...list, subject]);
            setSubject("");
        }}>추가</button>
    </>
}

export default App;