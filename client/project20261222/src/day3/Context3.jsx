import { useContext, useState } from "react"
import { DarkModeContext } from "./context/DarkModeContext"

function Header() {
    const { mode, setMode } = useContext(DarkModeContext)
    return <>
        <div style={{
            height: "50px",
            border: "1px solid black",
            padding: "10px",
            backgroundColor: mode ? "white" : "#333333cf",
            color: !mode ? "white" : "#333333cf"
        }}>
            헤더!
            <button onClick={() => setMode(prev => !prev)}>{mode ? "☀️" : "🌙"}</button>
        </div>
    </>
}
function Body() {
    const { mode } = useContext(DarkModeContext)
    return <>
        <div style={{
            height: "250px",
            border: "1px solid black",
            padding: "10px",
            backgroundColor: mode ? "white" : "#333333cf",
            color: !mode ? "white" : "#333333cf"
        }}>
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
    return <>
        <div style={{ height: "100px", border: "1px solid black", width: "400px", padding: "10px" }}>
            SubContent!
            <h3></h3>
        </div>
    </>
}

export default function Context3() {
    const [mode, setMode] = useState(true);
    return <>
        <div style={{
            border: "1px solid black",
            padding: "20px",
            // backgroundColor: mode ? "white" : "#333333cf",
            // color: !mode ? "white" : "#333333cf"
        }}>
            App
            <DarkModeContext.Provider value={{ mode, setMode }}>
                <Header></Header>
                <Body></Body>
                <Footer></Footer>
            </DarkModeContext.Provider>
        </div>
    </>
}