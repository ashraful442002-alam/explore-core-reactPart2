
import './App.css'
import Counter from './Count'
import Batsmen from './Batsman'

function App() {
  function handleClick(){
    alert('I am clicked.')
  }

  const handleClick2 = ()=>{
    alert('Clicked2')
  }
  

  return (
    <>
      <h3>Vite + React</h3>
      <Batsmen></Batsmen>
      {/* <Counter></Counter> */}
      {/* <button className='cssbuttons-io-button' onClick={handleClick}>Click Me</button>

      <button onClick={handleClick2}>Clicked 2</button> */}
    </>
  )
}

export default App
