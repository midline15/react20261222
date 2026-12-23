export default function App(){

    function addUser(){}

    return <>
        <form onSubmit={addUser}>
            <div>
                아이디(5~10글자) : <input required minLength={5} maxLength={10}></input>
            </div>
            <div>
                나이(1~120) : <input required type="number" min={1} max={120} step={1}></input>
            </div>
            <div>
                핸드폰번호(1~120) : <input pattern="[0-9]{11}"></input>
            </div>

            <div>
                <button type="submit">추가</button>
            </div>
        </form>
    </>
}