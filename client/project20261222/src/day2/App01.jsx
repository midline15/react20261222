import { useState } from "react"
import Footer from "./component/Footer"
import Header from "./component/Header"
import MainContent from "./component/MainContent"
import SubContent from "./component/SubContent"

export default function App(){
    const [keyword, setKeyword] = useState("");
    let [name, setName] = useState("없음");
    let list = [
        {id : "hong", name : "홍길동", age : 30},
        {id : "kim", name : "김철수", age : 25},
        {id : "park", name : "박영희", age : 20}
    ];

    return <>
        <Header header="헤더 영역!" />
        <hr />
        <div style={{color: "green", fontWeight: "bold"}}>keyword : {keyword}</div>
        <hr />
        <MainContent txt="메인!" onFunction={(message) => {
            alert(message);
        }} />
        <MainContent txt="두번째!" onFunction={(message) => {
            setKeyword(message);
        }} />
        <MainContent txt="세번째!" onFunction={setKeyword} />
        <hr />
        <div>
            클릭한 이름 : {name}
        </div>
        <SubContent list={list} onAlert={(name) =>{
            alert(name);
            setName(name);
        }}/>
        <hr />
        <Footer />
    </>
}