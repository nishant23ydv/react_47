import React from 'react'

const App = () => {
  return (
  //  < div>                         // Here we create a div then pass to different div in this
  //   <div id='parent'>             // If we don't want a extra div then we have to use fragments
  //     <h1 id='child1'>Hello</h1>
  //     <h2 id='child2'>Hello</h2>
  //   </div>
  //   <div className="chacha">
  //   </div>
  //   </div>

  //Fragments
    <>
     <div id='parent'>             
      <h1 id='child1'>Hello</h1>
      <h2 id='child2'>Hello</h2>
    </div>
    <div className="chacha">
    </div>
    </>
  )
}

export default App



// rafce is used for the Syntax
// import React from 'react'

// const App = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default App
