import styled from 'styled-components'
import TotalScore from './TotalScore'
import NumberSelector from './NumberSelector'
import RoleDice from './RoleDice'
import { useState } from 'react';
import {Button} from './StartGame'
import Rules from './Rules';

function GamePlay() {
  const [currentDice, setCurrentDice] = useState(1);
  const [selectedNumber, setSelectedNumber] = useState();
  const [score, setScore] = useState(0)
  const [error, setError] = useState("")
 
   const generateRandomNumber = (min, max) =>{
    console.log(Math.floor(Math.random() * (max - min)+min))
    return Math.floor(Math.random() * (max - min)+min);
  }
  
  const roleDice = ()=>{
    if(!selectedNumber) {
      setError("You have not selected any number");
      return;
    }
    
    const randomNumber = generateRandomNumber(1,7)
    setCurrentDice(randomNumber);

    if(selectedNumber === randomNumber){
    setScore((prev) => prev+randomNumber)
  }else{
    setScore((prev)=> prev-2)
  }
  setSelectedNumber(undefined)

  }

  const resetScore =() =>{
    setScore(0);
  }
  

  return (
     
    <GamePlayContainer>
      <div className="top_section">
        <TotalScore score={score}/>
        <NumberSelector setError={setError} error={error} selectedNumber={selectedNumber} setSelectedNumber={setSelectedNumber}/>
      </div>
    <RoleDice currentDice={currentDice} roleDice={roleDice}/>
    
    <div className="btns">
      <Button onClick={resetScore}>Reset</Button>
      <Button>Show Rules</Button>
    </div>
    <Rules/>
    </GamePlayContainer>
   
  )
}

export default GamePlay

const GamePlayContainer = styled.div`
  .top_section{
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .btns{
    display: flex;
    flex-direction: column;
    max-width: 240px;
    margin: 0 auto;
    gap: 10px;
    margin-top: 10px;
  }
`
