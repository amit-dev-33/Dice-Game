import styled from "styled-components"
import Dice_1 from "../assets/dice_1.png"
import Dice_2 from "../assets/dice_2.png"
import Dice_3 from "../assets/dice_3.png"
import Dice_4 from "../assets/dice_4.png"
import Dice_5 from "../assets/dice_5.png"
import Dice_6 from "../assets/dice_6.png"

const diceImages = {
  1: Dice_1,
  2: Dice_2,
  3: Dice_3,
  4: Dice_4,
  5: Dice_5,
  6: Dice_6,
};


function RoleDice({currentDice, roleDice}) {

  return (
    <DiceContainer>
      <div className="dice" onClick={roleDice}>
        <img src={diceImages[currentDice]} alt="dice roll" />
      </div>
      <p>Click on Dice to roll</p>
    </DiceContainer>
  )
}

export default RoleDice

const DiceContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 45px;
  
  .dice{
    cursor: pointer;
  }
`