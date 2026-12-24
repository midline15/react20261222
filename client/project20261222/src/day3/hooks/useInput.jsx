import { useState } from "react";

export function useInput(init=""){
    const [value, setValue] = useState(init);
    function handleChange(e){
        setValue(e.target.value);
    }
    function reset(){
        setValue(init);
    }
    return {value, handleChange, reset}
}