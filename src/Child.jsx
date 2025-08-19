import React from 'react'

const Child = (props) => {
    const a = "dei parent athan APP component na nee enna periya maira?"
  return (
    <>
    <div>Child</div>
    {/* if you want to send data to your parent, you need to uplift the state that is send your data as a parameter to a function that is defined in parent component(a component is a parent component to an another component where the another component is being rendered) */}
    <button onClick={() => props.fun(a)}>click</button>
    </>
  )
}

export default Child