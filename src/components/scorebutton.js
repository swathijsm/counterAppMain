export function Scoreupdate(props){
    const { update} =props;
  /*  function incrimentbynum(){
  */
    return(
<div className="score-container">
      <button className="score-button" onClick={()=>{update(1)}}>+1</button>
      <button className="score-button" onClick={()=>{update(5)}}>+5</button>
    </div>)
}