import { useState } from "react";

function App() {
    const [user, setUser] = useState({
        id: "hong",
        name: "홍길동",
        age: 30
    });

    return <>
        <div>
            아이디 : {user.id}
        </div>
        <div>
            이름 : {user.name}
        </div>
        <div>
            나이 : {user.age}
        </div>
        <hr />
        <button onClick={() => {
            setUser({...user, age: 31})
        }}>수정</button>
    </>
}

export default App;