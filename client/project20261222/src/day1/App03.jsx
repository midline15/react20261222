import {useState} from "react";

function App() {
    let letNum = 1;
    // let obj = useState(1);
    // console.log(obj);
    
    // let stateNum = obj[0];
    // let setNum = obj[1];
    let [stateNum, setNum] = useState(1);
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
            <button onClick={increasNum()}>증가</button>
        </div>
    </>
}

export default App;