import { useState } from "react"

function Header({setNum}) {
    return <>
        <div style={{ height: "50px", border: "1px solid black", padding: "10px" }}>
            헤더!
            <button onClick={() => setNum(prev => ++prev)}>증가</button>
        </div>
    </>
}
function Body({num}) {
    return <>
        <div style={{ height: "250px", border: "1px solid black", padding: "10px" }}>
            Body
            <Content num={num} />
        </div>
    </>
}
function Footer() {
    return <>
        <div style={{ height: "50px", border: "1px solid black", padding: "10px" }}>
            푸터!
        </div>
    </>
}

function LSide() {
    return <>

    </>
}
function Content({num}) {
    return <>
        <div style={{ height: "150px", width: "600px", border: "1px solid black", padding: "10px" }}>
            Content
            <SubContent num={num} />
        </div>
    </>
}

function SubContent({num}) {
    return <>
        <div style={{ height: "100px", border: "1px solid black", width: "400px", padding: "10px" }}>
            SubContent!
            <h3>{num}</h3>
        </div>
    </>
}

export default function Context1() {
    const [num, setNum] = useState(10);
    return <>
        <div style={{border: "1px solid black", padding: "20px" }}>
            App
            <Header setNum={setNum}></Header>
            <Body num={num}></Body>
            <Footer></Footer>
        </div>
    </>
}