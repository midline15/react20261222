import { useEffect, useState } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

export default function EmpList() {
    const navigate = useNavigate();
    let [list, setList] = useState([]);

    async function getUserList() {
        await fetch(`http://localhost:3000/emp`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setList(data.list);
            })
    }

    async function removeUser(empNo) {
        await fetch(`http://localhost:3000/emp/${empNo}`, {
            method: "DELETE"
        })
            .then(res => res.json())
            .then(data => {
                alert(data.message);
                getUserList();
            })
    }

    useEffect(() => {
        getUserList();
    }, []);

    return <>
        <div>
            <table>
                <thead>
                    <tr>
                        {["사번", "이름", "직급", "급여", "삭제", "수정"].map(item => <th key={item}>{item}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {list.map(item => {
                        return <tr key={item.EMPNO}>
                            <td>{item.EMPNO}</td>
                            <td>
                                <a href="" onClick={(e) => {
                                    e.preventDefault();
                                    navigate(`/emp/view/${item.EMPNO}`);
                                }}>{item.ENAME}</a>
                            </td>
                            <td>{item.JOB}</td>
                            <td>{item.SAL}</td>
                            <td><button onClick={() => {
                                confirm("정말 삭제??")
                                    ? removeUser(item.EMPNO)
                                    : null
                            }}>삭제</button></td>
                            <td><button onClick={() => {
                                navigate(`/emp/edit/${item.EMPNO}`);
                            }}>수정</button></td>
                        </tr>
                    })}
                </tbody>
            </table>
        </div>
        <div>
            <button onClick={() => {
                navigate(`/emp/add`);
            }}>사원 등록</button>
        </div>
    </>
}