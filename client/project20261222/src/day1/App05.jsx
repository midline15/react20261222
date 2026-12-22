import {useState, useRef} from "react";

function App() {
    let letNum = 1;
    let [stateNum, setNum] = useState(1);
    let refNum = useRef(1);

    function increasNum () {
        setNum(prev => prev+1)
    } 

    return <>
        <div>
            let 변수 : {letNum}
            <button onClick={()=>{
                letNum++;
                console.log(letNum);
                }}>let 증가</button>
        </div>
        <hr />
        <div>
            state 변수 : {stateNum}
            <button onClick={()=>setNum(++stateNum)}>증가</button>
        </div>
        <hr />
        <div>
            refNum : {refNum.current}
            <button onClick={() => {
                refNum.current++;
                console.log(refNum.current);
            }}>증가</button>
        </div>
    </>
}

export default App;