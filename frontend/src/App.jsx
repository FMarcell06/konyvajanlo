import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './Home'
import { Books } from './components/Books'

function App() {
 

  return (

    <BrowserRouter>
    <Routes>
    <Route path='/' element={ <Home/> } />
        <Route path='/booksbycategory/:categId' element={ <Books /> } />
        <Route path='/booksbysearch/:searchedWord' element={ <Books /> } />
    </Routes>
    </BrowserRouter>
  )
}

export default App
