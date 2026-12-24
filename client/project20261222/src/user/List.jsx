import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

export default function List() {
    const navigate = useNavigate();
    const [userList, setUserList] = useState([]);

    function getUserList() {
        fetch(`http://localhost:3000/user`)
            .then(res => res.json())
            .then(data => {
                setUserList(data.list);
            });
    }

    useEffect(() => {
        getUserList();
    }, []);

    return <>
        <ul>
            {userList.map(item => <li key={item.USERID}>아이디 : {item.USERID} / 이름:
                <a href="" onClick={e => {
                    e.preventDefault();
                    navigate(`/user/view/${item.USERID}`)
                }}>
                    {item.NAME}
                </a>
            </li>
            )}
        </ul>
    </>
}