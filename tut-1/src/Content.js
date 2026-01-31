import React from 'react'


const Content = () => {
  const handleClick = () => {
    console.log("You clicked itt!");
  }
  const handleClickEvent = (e) => {
    console.log(e);
  }
  const name = "Uday";
  return (
    <main>
      Hello {name}
      <button onClick={handleClick}>Click IT</button>
      <button onClick={(e) => handleClickEvent(e)}>Click IT</button>
    </main>
  )
}

export default Content