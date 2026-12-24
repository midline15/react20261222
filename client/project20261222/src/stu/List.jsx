import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

export default function List() {
    const navigate = useNavigate();
    const [stuList, setStuList] = useState([]);

    function getStuList() {
        fetch(`http://localhost:3000/stu`)
            .then(res => res.json())
            .then(data => {
                setStuList(data.list);
            });
    }

    useEffect(() => {
        getStuList();
    }, []);

    return <>
        <ul>
            {stuList.map(item => <li key={item.STUNO}>학번 : {item.STUNO} / 이름:
                <a href="" onClick={e => {
                    e.preventDefault();
                    navigate(`/stu/view/${item.STUNO}`)
                }}>
                    {item.NAME}
                </a>
            </li>
            )}
        </ul>
    </>
}