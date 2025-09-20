import './App.css'
import { Mensagem } from './messagem'

function App() {

  return (
    <>
      <h1>Olá, Mundo</h1>
      <p>Minha página react com vite</p>
      <Mensagem texto="Renê" />
      <Mensagem texto="João" />
      <Mensagem texto="José" />
    </>
  )
}

export default App
