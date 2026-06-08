import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

// function Greet(){
//   return(
//     <h1>this is heading</h1>
//   )
// }


// this will not work
// const reactelement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'click me to visit google'

// }

const anotherelement = (
  <a href="https://google.com" target='_blank'>visit google</a>
)

const anotheruser = "chai aur user"

// const createelement = React.createElement(
//   'a',
//   {href: 'https://google.com', target: '_blank'},
//   'click me to visit google',
//    anotheruser
// )
createRoot(document.getElementById('root')).render(
  
    anotherelement
    // createelement
    // <App />

)
