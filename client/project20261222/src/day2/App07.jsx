import { useState } from "react"

export default function App() {
    const [subject, setSubject] = useState("");
    const [gender, setGender] = useState("F");
    const [hobbies, setHobbies] = useState(["game", "study"]);

    const register = () => {
        console.log(gender);
    }

    const hobbySelect = (e) => {
        const {value, checked} = e.target;
        if(checked){
            setHobbies([...hobbies, value]);
        }else{
            setHobbies(hobbies.filter(item => item != value));
        }
    }
    return <>
        <div>
            <select value={subject} onChange={e => setSubject(e.target.value)}>
                <option value="">:: 선택 ::</option>
                <option value="java">자바</option>
                <option value="oracle">오라클</option>
                <option value="html">HTML</option>
            </select>
        </div>
        <hr />
        <div>
            성별 :
            <label>
                <input
                    type="radio"
                    name="gender"
                    value="M"
                    checked={gender == "M"}
                    onChange={e => setGender(e.target.value)}
                />남자
            </label>
            <label>
                <input
                    type="radio"
                    name="gender"
                    value="F"
                    checked={gender == "F"}
                    onChange={e => setGender(e.target.value)}
                />여자
            </label>
        </div>
        <hr />
        <div>
            취미 :
            <label>
                <input
                    type="checkbox"
                    value="study"
                    checked={hobbies.includes("study")}
                    onChange={hobbySelect}
                />공부
            </label>
            <label>
                <input
                    type="checkbox"
                    value="game"
                    checked={hobbies.includes("game")}
                    onChange={hobbySelect}
                />게임
            </label>
            <label>
                <input
                    type="checkbox"
                    value="movie"
                    checked={hobbies.includes("movie")}
                    onChange={hobbySelect}
                />영화감상
            </label>
        </div>
        <div>선택한 취미 : {hobbies.join(",")}</div>
        <hr />
        <div>
            <button onClick={register}>클릭</button>
        </div>
    </>
}