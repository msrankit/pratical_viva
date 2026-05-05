import React,{createContext, useState} from 'react'
import Child from './Child'

export const userContext = createContext()


const App = () => {
  const [count, setCount] = useState(0)
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <userContext.Provider value={{ name: "ANKIT" }}>
        <Child/>
      </userContext.Provider>
    </div>
  )
}

export default App