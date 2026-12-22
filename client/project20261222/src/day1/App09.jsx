import { useState } from "react";

function App() {
    let [list, setList] = useState(["자바", "오라클", "HTML"]);

    // function test() {
    //     let newList = list.filter(item => item != "HTML");
    //     console.log(newList);
    // }
    // test();

    function updateSubject(subject){
        setList(list.map(item => item == "오라클" ? subject : item));
    }

    return <>
        <h2>과목 목록</h2>
        <hr />
        <ul>
            {list.map(item => {
                return <li key={item}>
                    {item}
                    <button onClick={() => confirm("정말삭제??")
                        ? setList(list.filter(tem => tem != item))
                        : null
                    }>삭제</button>
                </li>
            })}
        </ul>
        <button onClick={() => {
            updateSubject("MySql");
        }}>수정</button>
        <hr />
    </>
}

export default App;