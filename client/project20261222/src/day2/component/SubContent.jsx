export default function SubContent(props){
    
    return <>
        <ol>
            {props.list.map(item => {
                return (<li key={item.id}>
                    <a href="" onClick={(e) => {
                        e.preventDefault();
                        props.onAlert(item.name);
                    }}>{item.name}</a>
                </li>)
                })}
        </ol>
    </>
}