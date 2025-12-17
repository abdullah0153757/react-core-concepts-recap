import Counter from './Counter'
import './App.css'
import Batsman from './Batsman'

function App() {

  function handleClick(){
    alert('I am clicked.')
  }

  const handleClick3 = () => {
    alert('Click 3')
  }


    const handleAdd5 = (num) => {
      const newNum = num + 5;
      alert(newNum);
    }

  return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>


      {/* <button onClick={}>Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2(){
        alert('Click 2')
      }}>Click me 2</button>
     
      <button onClick={handleClick3}>click me 3</button>
      <button onClick={() => alert('click 4')}>click me 4</button>

      <button onClick={() => handleAdd5(10)}>Click add 5</button>
    </>
  )
}

export default App
