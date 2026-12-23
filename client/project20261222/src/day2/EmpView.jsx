import { useState,useEffect } from "react";
import { useParams } from "react-router-dom";

export default function EmpView(){
    const {empNo} = useParams();
    const [info, setInfo] = useState();

    function getUser(){
        fetch(`http://localhost:3000/emp/${empNo}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setInfo(data.info);
            })
    }

    useEffect(()=>{
        getUser();
    }, []);
    
    return <></>
}