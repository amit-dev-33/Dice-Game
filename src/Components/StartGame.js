import styled from "styled-components";
import Dices from '../assets/dices 1.png'


function StartGame({toggle}) {
  return (
    <GameContainer>
      <img src={Dices} alt="" />
      <div>
      <h1>Dice Game</h1>
      <Button onClick={toggle}>Play Now</Button>
      </div>
    </GameContainer>
  )
}

export default StartGame

const GameContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 30px;
  max-width: 1280px;
  
  h1{
    font-size: 96px;
    text-transform: uppercase;
  }
`

export const Button  = styled.button`
  background-color: black;
  font-size: 16px;
  padding: 6px 30px;
  border: 1px solid black;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  transition: 0.3s background-color ease-in;
  min-width: 220px;
  white-space: nowrap;

  &:hover{
    background-color: white;
    color: black;
    border: 1px solid black;
     transition: 0.3s background-color ease-in;
    }
`