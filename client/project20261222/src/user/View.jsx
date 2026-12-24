import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function View(){
    const navigate = useNavigate();
    const {userId} = useParams();
    const [info, setInfo] = useState({});

    function getUser(){
        fetch(`http://localhost:3000/user/${userId}`)
            .then(res => res.json())
            .then(data => {
                if(data.success){
                    setInfo(data.info);
                }else{
                    alert("아이디가 존재하지 않습니다.")
                    navigate("/user/list");
                }
            });
    }

    useEffect(() => {
        getUser();
    },[]);

    return <>
        <div>아이디 : {info.USERID}</div>
        <div>이름 : {info.NAME}</div>
        <div>
            <button onClick={() => {
                fetch(`http://localhost:3000/user/${userId}`,{
                    method : "DELETE"
                })
                    .then(res => res.json())
                    .then(data => {
                        alert(data.message);
                        if(data.success){
                            navigate("/user/list")
                        }
                    });
            }}>삭제</button>
        </div>
    </>
}