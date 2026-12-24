import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function View(){
    const navigate = useNavigate();
    const {stuNo} = useParams();
    const [info, setInfo] = useState({});

    function getStu(){
        fetch(`http://localhost:3000/stu/${stuNo}`)
            .then(res => res.json())
            .then(data => {
                if(data.success){
                    setInfo(data.info);
                }else{
                    alert("학번이 존재하지 않습니다.")
                    navigate("/stu/list");
                }
            });
    }

    useEffect(() => {
        getStu();
    },[]);

    return <>
        <div>학번 : {info.STUNO}</div>
        <div>이름 : {info.NAME}</div>
        <div>
            <button onClick={() => {
                fetch(`http://localhost:3000/stu/${stuNo}`,{
                    method : "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        alert(data.message);
                        if(data.success){
                            navigate("/stu/list")
                        }
                    });
            }}>삭제</button>
        </div>
    </>
}