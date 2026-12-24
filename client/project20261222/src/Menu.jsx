import { Link } from 'react-router-dom';

function Menu() {
  return (
    <nav style={{ margin: "30px", fontSize: "40px" }}>
      <ul>
        <li><Link to="/useEffect1">useEffect1.js</Link></li>
        <li><Link to="/emp/list">empList 실습</Link></li>
        <li><Link to="/input">input 검증</Link></li>
        <li><Link to="/custom-hook1">커스텀1</Link></li>
        <li><Link to="/custom-hook2">커스텀2</Link></li>
        <li><Link to="/custom-hook3">커스텀3</Link></li>
        <li><Link to="/login">로그인</Link></li>
        <li><Link to="/context1">useContext</Link></li>
        <li><Link to="/context2">useContext</Link></li>
        <li><Link to="/context3">useContext</Link></li>
        <li><Link to="/stu/list">학생목록</Link></li>
        <li><Link to="/user/list">회원목록</Link></li>
      </ul>
    </nav>
  );
}

export default Menu;