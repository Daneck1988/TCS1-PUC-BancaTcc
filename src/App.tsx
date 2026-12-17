import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { AppRouters } from './routes'
import { Navbar } from './components/Navbar'

function App() {

  return (
    <>
    <BrowserRouter>
      <Navbar />
      <AppRouters />
    </BrowserRouter>
    </>
  )
}

export default App
