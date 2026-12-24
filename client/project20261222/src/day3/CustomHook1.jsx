import { useState } from "react"

// 직접 만드는 hook
function useCounter(){
    const [count, setCount] = useState(1);
    function increase(){
        setCount(prev => ++prev);
    }

    function decrease(){
        setCount(prev => --prev);
    }

    return {count, increase, decrease}
}

function CountUp(){
    const [count, setCount] = useState(1);
    function increase(){
        setCount(prev => ++prev);
    }

    function decrease(){
        setCount(prev => --prev);
    }

    return <>
        <h3>Count : {count}</h3>
        <div>
            <button onClick={increase}>증가</button>
            <button onClick={decrease}>감소</button>
        </div>
    </>
}

export default function CustomHook1(){
    let {count, increase, decrease} = useCounter();
    return <>
        <CountUp />
        <hr />
        <h3>Count : {count}</h3>
        <div>
            <button onClick={increase}>증가</button>
            <button onClick={decrease}>감소</button>
        </div>
    </>
}