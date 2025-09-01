import styled from "styled-components"

function NumberSelector({setError, error, selectedNumber, setSelectedNumber}) {

  const arrayNumber = [1, 2, 3, 4, 5, 6]
  
  const NumberSelectorHandler = (value) =>{
    setSelectedNumber(value)
    setError("")
  }
 
  return (
    <NumberSelectorContainer>
      <p className="error">{error}</p>
       <div className="flex">
          {arrayNumber.map((value,i) => (
        <Box
        isSelected={value === selectedNumber}
        key={i} onClick={() => NumberSelectorHandler(value)}>
          {value}
        </Box>
        ))}
      
       </div>
      <p>Select Number</p>
      </NumberSelectorContainer>
    
  )
}

export default NumberSelector

const NumberSelectorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: end;
  padding-top: 70px;

  .flex{
    display: flex;
    gap: 24px;
  }

  p{
    font-size: 24px;
    font-weight: 500;
  }
  .error{
    color: red ;
  }
`

const Box = styled.div`
  border: 1px solid black;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  height: 72px;
  width: 72px;
  cursor: pointer;
  background-color: ${(props) => props.isSelected ? "black" : "white"};
  color: ${(props) => props.isSelected ? "white" : "black"};
  font-weight: 600;
`