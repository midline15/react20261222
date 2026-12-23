import { useRef, useState } from "react"

export default function App() {
    let [list, setList] = useState([
        "자바", "오라클", "리액트"
    ]);
    const subjectRef = useRef("");
    const [subject, setSubject] = useState("");
    return <>
        <ul>
            {list.map(item => <li key={item}>{item}</li>)}
        </ul>

        <div>
            State
            <input value={subject} onChange={(e) => {
                setSubject(e.target.value);
            }} />

            <button onClick={() => {
                setList([...list, subject]);
                setSubject("");
            }}>추가</button>
        </div>

        <div>
            Ref
            <input ref={subjectRef} />

            <button onClick={() => {
                setList([...list, subjectRef.current.value]);
                subjectRef.current.value = "";
                subjectRef.current.focus();
            }}>추가</button>
        </div>

    </>
}