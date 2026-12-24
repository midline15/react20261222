import { useState } from "react"

// 직접 만드는 hook
export function useCounter(init = 1){
    const [count, setCount] = useState(init);
    function increase(){
        setCount(prev => ++prev);
    }

    function decrease(){
        setCount(prev => --prev);
    }

    function reset(){
        setCount(init);
    }
    return {count, increase, decrease, reset}
}
