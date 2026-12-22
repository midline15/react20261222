import { useState } from "react";

function App(){
    let [num, setNum] = useState(0);

    return <>
        <div>
            {num > 4 ? "큰 수" : "작은 수" }
        </div>
        <hr />
        <div>
            {num}
            <button onClick={() => {
                setNum(++num);
            }}>증가</button>
            <button onClick={() => {
                num != 0 ? setNum(--num) : null;
            }}>감소</button>
        </div>
    </>
}

export default App;