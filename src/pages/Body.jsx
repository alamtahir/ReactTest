import Content from "./Content"

function Body(props) {

    return <>
    <h1> body ;{props.name} </h1>
    <Content name={props.name} />
    </>
}
export default  Body