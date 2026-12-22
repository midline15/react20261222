import { useRef } from "react";

function App(){
    let idRef = useRef("");
    let pwdRef = useRef("");

    return <>
        <div>
            아이디 : <input ref={idRef} />
        </div>
        <div>
            비밀번호 : <input ref={pwdRef} type="password" />
        </div>
        <div>
            {/* 버튼 클릭 시 아이디 : test, 비밀번호 : 1234면 '성공' 메시지 출력 */}
            <button onClick={e => {
                console.log(idRef.current.value);
                // idRef.current.focus();
                if(idRef.current.value == "test" && pwdRef.current.value == "1234"){
                    alert("로그인 성공!")
                } else{
                    alert("로그인 실패!")
                }
            }}>로그인</button>
        </div>
    </>
}

export default App;