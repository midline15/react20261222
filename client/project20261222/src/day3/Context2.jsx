import { useContext, useState } from "react"
import { NumberContext } from "./context/NumberContext"

function Header() {
    const {setNum} =useContext(NumberContext);
    return <>
        <div style={{ height: "50px", border: "1px solid black", padding: "10px" }}>
            헤더!
            <button onClick={() => setNum(prev => ++prev)}>증가</button>
        </div>
    </>
}
function Body() {
    return <>
        <div style={{ height: "250px", border: "1px solid black", padding: "10px" }}>
            Body
            <Content />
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
function Content() {
    return <>
        <div style={{ height: "150px", width: "600px", border: "1px solid black", padding: "10px" }}>
            Content
            <SubContent />
        </div>
    </>
}

function SubContent() {
    let {num} = useContext(NumberContext);
    return <>
        <div style={{ height: "100px", border: "1px solid black", width: "400px", padding: "10px" }}>
            SubContent!
            <h3>{num}</h3>
        </div>
    </>
}

export default function Context2() {
    const [num, setNum] = useState(10);
    return <>
        <div style={{ border: "1px solid black", padding: "20px" }}>
            App
            <NumberContext.Provider value={{num,setNum}}>
                <Header></Header>
                <Body></Body>
                <Footer></Footer>
            </NumberContext.Provider>
        </div>
    </>
}