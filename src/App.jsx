import React, {useState} from 'react';
import "./App.css";

const App = () => {
const [count, setCount] = useState(0);

function increase (){
    setCount(count+1)
}

function decrease (){
    setCount(count-1)
}
function reset (){
  setCount(count * 0)
}

  return (
    <div>
    <h1>count:{count}</h1>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
    </div>
  )
}

export default App