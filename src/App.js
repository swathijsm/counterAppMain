import logo from './logo.svg';
import './App.css';
import './components/incriment.css';
import { Incrimentcontainer } from './components/incrimental';
import { Scoreupdate } from './components/scorebutton';
import { useState } from 'react';
//let count=0;

function App(prop) {
  const {initialscore}=prop;
  let [score, setScore]=useState(initialscore)
  console.log("scoreeeeee", score)
  function scoreinc(value){
    score=score+value;
    //setScore(score);
    setScore((score)=>score+value)
    }
  // function scoreincby5(){
  //   score=score+5;
  //   scoreedit(score);
  // }
  return (<div>
    <Incrimentcontainer score={score} />
    <Scoreupdate update={scoreinc} />
  </div>)
}
export default App;
