
import './App.css'
import { Message } from './components/message'
import ButtonUsage from './components/button'
import TextField from '@mui/material/TextField';

function App() {
  return (
    <>
      <Message>Rene</Message>
      <ButtonUsage />
      <TextField id="outlined-basic" label="Outlined" variant="outlined" />
    </>
  )
}

export default App
