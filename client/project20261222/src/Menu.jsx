import { Link } from 'react-router-dom';

function Menu() {
  return (
    <nav style={{ margin: "30px", fontSize: "40px" }}>
      <ul>
        <li><Link to="/useEffect1">useEffect1.js</Link></li>
        <li><Link to="/emp/list">empList 실습</Link></li>
        <li><Link to="/input">input 검증</Link></li>
      </ul>
    </nav>
  );
}

export default Menu;