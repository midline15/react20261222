export default function MainContent(props) {
    return <>
        <div>
            <a href="/" onClick={(e)=>{
                e.preventDefault();
                props.onFunction(props.txt);
            }}>{props.txt}</a>
        </div>
    </>
}