export function Incrimentcontainer(props){
    const { score }=props;
    console.log("incrimetal",score)
    return (
    <div className="incriment_container score-container">
    <h1 className='score'>{score}</h1>
    </div>
    );}
