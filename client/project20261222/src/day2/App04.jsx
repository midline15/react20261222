import { useEffect, useState } from "react"

export default function App() {
    let [num, setNum] = useState(1);
    let [num2, setNum2] = useState(2);

    // 두번째 인자값이 없을 경우 렌더링 될 때마다 실행
    // 두번째 인자값이 빈 리스트([])일 경우 최초 한번만 실행
    // 두번째 인자값이 리스트안에 값이 있으면 해당 값이 변경될 때마다 실행
    useEffect(() => {
        console.log("num1 : useEffect 실행!")
    },[num]);

    useEffect(() => {
        console.log("num2 : useEffect 실행!")
    },[num2]);

    return <>
        <div>
            {num}
            <button onClick={() => { setNum(++num); }}>+1</button>
        </div>
        <hr />
        <div>
            {num2}
            <button onClick={() => { setNum2(++num2); }}>+1</button>
        </div>
    </>
}