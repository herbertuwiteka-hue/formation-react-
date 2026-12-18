import { useState } from 'react'
import './App.css'
import UseEffect from './UseEffect'
import LoginPage from './pages/LoginPage'
import MainPage from './pages/MainPage'

function App() {
  const [nombre, setNombre] = useState(0)
  const [checked, setChecked] = useState(true)
  const list = [{id: 1, name: 'React'}, {id: 2, name: 'Vue'}, {id: 3, name: 'Angular'}]

  return (
    <>
     {/* <UseEffect /> */}
     <MainPage />
    </>
  //   <div className="App">
      
  //     <h1>Counter</h1>
  //     <p>{nombre}</p>
  //     <button onDoubleClick={() => setNombre(nombre + 1)}>
  //       Increment
  //     </button>
  //     <button onDoubleClick={() => setNombre(nombre - 1)}>
  //       Decrement
  //     </button>
  //      {/* // Events for bouttons */}
  //     <button onMouseDown={() => setNombre(0)}>
  //       Reset
  //     </button>
  //     <p >{nombre ? `Nombre: ${nombre}` : 'Le nombre est 0'}</p>
  //     <p>{nombre && `Nombre: ${nombre}`}</p>
  //     {nombre? <p>Nombre: {nombre}</p> : <h2>Le nombre est 0</h2>}

  //     <table >
  //       <tr>
  //         <th>Id</th>
  //         <th>Name</th>
  //       </tr>
  //       {list.map((item) => (
  //         <tr key={item.id} >
  //           <td >{item.id}</td>
  //           <td>{item.name}</td>
  //         </tr>
  //       ))}
  //     </table>
     
  // </div>
  )
}

export default App
