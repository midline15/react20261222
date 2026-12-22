function Header() {
    return <>
        <h2>
            <a href="" onClick={(e) => {
                console.log(e);
                e.preventDefault();
                alert("헤더");
            }}>헤더~~</a>
        </h2>
    </>
}

function Content(props) {
    return <>
        <a href="" onClick={(e) => {
            e.preventDefault();
            props.onAlert();
        }}>
            <div>{props.txt}</div>
        </a>
    </>
}

function SubContent(props) {
    return <>
        <div>
            {props.contents}
            <button onClick={(e)=>{
                props.onText(props.contents);
            }}>클릭</button>
        </div>
    </>
}

function Footer(props) {
    return <>
        <h3>
            <a href="" onClick={(e) => {
                e.preventDefault();
                props.onTest(props.str);
            }}>{props.footerTxt}</a>
        </h3>
    </>
}

function App() {
    let str = "Hello React";
    function test() {
        alert("컨텐츠2");
    }

    return (
        <>
            <Header />

            <Content txt="컨텐츠1!!" onAlert={() => {
                alert("컨텐츠1");
            }} />
            <Content txt="ㅋㅋㅋㅋ" onAlert={test} />

            <hr />

            <SubContent contents="리액트" onText={(txt) => {
                alert(txt+"\nㅋㅋㅋㅋ");
            }} />
            <SubContent contents="노잼" onText={(txt) => {
                alert(txt+"\nㅇㅈ");
            }} />

            <hr />

            <div>{str}</div>

            <Footer str="1" footerTxt="2" onTest={(str) => {
                alert(str);
            }} />
            <Footer str="q" footerTxt="w" onTest={(str) => {
                alert(str);
            }}  />
        </>
    )
}

export default App;