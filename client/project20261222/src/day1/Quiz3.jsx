import { useState } from "react";

function Product(props){
    let [quantity, setQuantity] = useState(1);
    let amount = quantity*props.price;

    return <>
        <h2>{props.name}</h2>
        <div>상품 가격: {props.price.toLocaleString()}원</div>
        <br />
        <div>
            <button onClick={() => {
                quantity > 0 ? setQuantity(--quantity) : null;
            }}>-</button>
            {quantity}개
            <button onClick={() => {
                setQuantity(++quantity);
            }}>+</button>
        </div>
        <h3>총 가격: {amount.toLocaleString()}원</h3>
    </>
}

function App(){
    return <>
        <h2>상품 주문</h2>
        <Product name="무선 키보드" price={30000} />
        <hr />
        <Product name="리액트 책" price={50000} />
    </>
}

export default App;