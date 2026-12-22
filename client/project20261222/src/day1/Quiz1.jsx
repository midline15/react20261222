import "../App.css";

function Table(props){
    return <>
        <table>
            <thead><tr>
                {props.hList.map(item => <th key={item}>{item}</th>)}
            </tr></thead>
            <tbody>{props.bList.map(item => {
                return (<tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.age}</td>
                    <td>{item.addr}</td>
                </tr>)
            })}</tbody>
        </table>
    </>
}

function App(){
    let headerList = ["아이디", "이름", "나이", "주소"];
    let userList = [
        {id: "hong", name:"홍길동", age: 30, addr:"인천"},
        {id: "kim", name:"김철수", age: 25, addr:"서울"},
        {id: "park", name:"박영희", age: 20, addr:"제주"}
    ];

    return <>
        <Table hList={headerList} bList={userList} />
    </>
}

export default App;