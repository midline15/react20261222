import { useState,useRef } from "react";
import "../App.css";

function App(){
    const [list,setList] = useState([
        {id: 1, name:"홍길동", age:20},
        {id: 2, name:"김철수", age:23},
        {id: 3, name:"박영희", age:25}
    ]);
    const userName = useRef("");
    const userAge = useRef();

    function addUser(user){
        setList([...list, user])
    }

    return <>
        <h2>학생 관리 프로그램</h2>
        <div>
            <input ref={userName} placeholder="이름" />
            <input ref={userAge} type="number" placeholder="나이" />
            <button onClick={() => {
                let user = { 
                    id : parseInt(list[list.length-1].id)+1,
                    name : userName.current.value,
                    age : userAge.current.value
                }
                addUser(user);
            }}>추가</button>
        </div>
        <hr />
        <table>
            <thead>
                {["번호","이름","나이","관리"].map(item => <th key={item}>{item}</th>)}
            </thead>
            <tbody>
                {list.map(item => <tr>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.age}</td>
                    <td>
                        <button onClick={() => {
                            let newList = list.map(tem => {
                                if(tem.id == item.id){
                                    tem.age++
                                }
                                return tem;
                            });
                             setList(newList);
                        }}>나이 +1</button>
                        <button onClick={() => {
                            let newList = list.filter(tem => tem.id != item.id);
                             setList(newList);
                        }}>삭제</button>
                    </td>
                </tr>)}
            </tbody>
        </table>
        <div>
            전체 학생 수 : {list.length}명
        </div>
    </>
}

export default App;