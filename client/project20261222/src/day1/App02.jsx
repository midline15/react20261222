function App() {

    let tag = <h3>Hello React!</h3>;
    let list = [
        <li>자바</li>,
        <li>오라클</li>,
        <li>HTML</li>,
        <li>리액트</li>
    ];
    // db에서 가져왔다고 가정
    let userList = [
        {id: "hong", name:"홍길동", age: 30, addr:"인천"},
        {id: "kim", name:"김철수", age: 25, addr:"서울"},
        {id: "park", name:"박영희", age: 20, addr:"제주"}
    ];

    let _userList = [];
    for(let i = 0; i < userList.length; i++){
        let user = userList[i];
        _userList.push(<li key={user.id}>이름 : {user.name}, 나이 : {user.age}</li>)
    }
    return <>
        <h2>두번째 실습</h2>
        <hr />
        {tag}
        <hr />
        <ul>{list}</ul>
        <hr />
        <ol>{_userList}</ol>
        <hr />
        <ol>
            {userList.map(user => 
                <li key={user.id}>이름 : {user.name}, 나이 : {user.age}</li>
            )}
        </ol>
    </>
}

export default App;