import React from 'react'
import Child from './Child'

const App = () => {

  const parent = (paramFromChild) => alert(paramFromChild)
  

  return (
    <>
    <div>App</div>
    <Child fun={parent}/>
    </>
  )
}

export default App