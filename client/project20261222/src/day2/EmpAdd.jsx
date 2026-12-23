import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EmpAdd() {

    const navigate = useNavigate();
    const isAdd = useRef(true);

    const [jobList, setJobList] = useState([]);
    const [job, setJob] = useState("");
    const [empNo, setEmpNo] = useState(String(useParams().empNo));
    const [eName, setEName] = useState("");
    const [sal, setSal] = useState("");
    const [deptNo, setDeptNo] = useState("");
    const getJobList = () => {
        fetch(`http://localhost:3000/emp/job-list`)
            .then(res => res.json())
            .then(data => {
                setJobList(data.list);
            })
    }
    const getUser = () => {
        fetch(`http://localhost:3000/emp/${empNo}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setEName(data.info.ENAME);
                setSal(data.info.SAL);
                setJob(data.info.JOB);
                setDeptNo(data.info.DEPTNO);
                isAdd.current = false;
            })
    }

    useEffect(() => {
        getJobList();
        getUser();
    }, [])

    let empNoValid = empNo.length == 4 && empNo.trim() != "";

    return <>
        <div>
            사원번호 :
            {isAdd.current 
            ? <>
                <input value={empNo} type="number" onChange={e => setEmpNo(e.target.value)} max={9999} />
                {empNo != "" &&
                    <div style={{ color: empNoValid ? "blue" : "red" }}>
                        {empNoValid ? "사용 가능한 사원번호입니다." : "사원번호는 4글자 입니다"}
                    </div>
                }
            </>
            : empNo}
        </div>
        <div>
            이름 :
            <input value={eName} onChange={e => setEName(e.target.value)} />
        </div>
        <div>
            직급 :
            <select value={job} onChange={e => setJob(e.target.value)}>
                <option value="">:: 선택 ::</option>
                {jobList.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
        </div>
        <div>
            급여 :
            <input type="number" max={5000} value={sal} onChange={e => setSal(e.target.value)} />
        </div>
        <div>
            부서 :
            <label><input
                type="radio"
                name="deptNo"
                value={10}
                checked={deptNo == 10}
                onChange={e => setDeptNo(e.target.value)}
            /> ACCOUNTING</label>
            <label><input
                type="radio"
                name="deptNo"
                value={20}
                checked={deptNo == 20}
                onChange={e => setDeptNo(e.target.value)}
            /> RESEARCH</label>
            <label><input
                type="radio"
                name="deptNo"
                value={30}
                checked={deptNo == 30}
                onChange={e => setDeptNo(e.target.value)}
            /> SALES</label>
        </div>
        {isAdd.current
            ? <button onClick={() => {
                fetch(`http://localhost:3000/emp`, {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json"
                    },
                    body: JSON.stringify({
                        empNo,
                        eName,
                        job,
                        sal,
                        deptNo
                    })
                })
                    .then(res => res.json())
                    .then(data => {
                        alert(data.message);
                        navigate(`/emp/list`);
                    })
            }}>저장</button>
            : <button onClick={() => {
                fetch(`http://localhost:3000/emp/${empNo}`, {
                    method: "PUT",
                    headers: {
                        "Content-type": "application/json"
                    },
                    body: JSON.stringify({
                        eName,
                        job,
                        sal,
                        deptNo
                    })
                })
                    .then(res => res.json())
                    .then(data => {
                        alert(data.message);
                        navigate(`/emp/list`);
                    })
            }}>수정</button>}
    </>
}