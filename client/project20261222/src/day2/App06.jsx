import { useState } from "react"

export default function App() {
    const [pwd1, setPwd1] = useState("");
    const [pwd2, setPwd2] = useState("");

    let pwd1Valid = pwd1.length >= 6 && pwd1.trim() != "";
    let pwd2Valid = pwd2.length >= 6 && pwd2.trim() != "" && pwd1 == pwd2;
    return <>
        <div>
            아이디 <input />
        </div>
        <div>
            비밀번호
            <input
                type="password"
                value={pwd1}
                onChange={e => setPwd1(e.target.value)}
            />
            {pwd1 != "" && 
                <div style={{color: pwd1Valid ? "blue" : "red"}}>
                    {pwd1Valid ? "사용 가능한 비밀번호입니다." : "6글자 이상 입력해주세요"}
                </div>
            }
        </div>
        <div>
            비밀번호 확인
            <input
                type="password"
                value={pwd2}
                onChange={e => setPwd2(e.target.value)}
            />
            {pwd2 != "" && 
                <div style={{color: pwd2Valid ? "blue" : "red"}}>
                    {pwd2Valid ? "비밀번호가 일치합니다." : "비밀번호를 확인해주세요"}
                </div>
            }
        </div>
    </>
}