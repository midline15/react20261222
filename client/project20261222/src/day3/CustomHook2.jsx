import { useCounter } from "./hooks/useCounter"

function CountUpA(){
    let {count, increase, decrease, reset} = useCounter();
    return <>
        <h3>Count : {count}</h3>
        <div>
            <button onClick={increase}>증가</button>
            <button onClick={decrease}>감소</button>
            <button onClick={reset}>리셋</button>
        </div>
    </>
}
function CountUpB(){
    let {count, increase, decrease} = useCounter(10);
    return <>
        <h3>Count : {count}</h3>
        <div>
            <button onClick={increase}>증가</button>
            <button onClick={decrease}>감소</button>
        </div>
    </>

}

export default function CustomHook2(){


    return <>
        <CountUpA />
        <CountUpB />
    </>
}