import logo from './logo.svg';
import './App.css';
import Input from './components/Input';
import Alert from './components/Alert';
import { useState } from 'react';


function App() {
  const [mode , setMode] = useState('light');
  const [alert , setAlert] = useState(null);

  

  function showAlert(message,type){
    setAlert({
      msg:message,
      type:type
  })

  setTimeout(()=>{
    setAlert(null)
  },2000)
  }
  return (
    <>
    <Alert alert={alert}/>
    <Input  showAlert={showAlert}/>
    
    </>
  );
}

export default App;
