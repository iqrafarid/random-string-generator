import React , {useState, useCallback, useEffect} from 'react'


export default function Input(props) {
    const [length,setLength]= useState(0);
    const[string,setString] = useState("");
    const[mode,setMode] = useState('light');

    function handleChange(e){
        setLength(Number(e.target.value));
        
    }

    //Using Callback here
    const enableMode = useCallback(() => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  }, []);


  //Using useEffect Here
    useEffect(()=>{ if(mode==="dark"){
    
      document.body.style.backgroundColor= 'white';
      document.body.style.color='black';
    }else{
   
      document.body.style.backgroundColor= '#042743';
      props.showAlert("Dark mode enable" , "success");
            document.body.style.color='white';
    }},[mode]);


    const generateString= useCallback(()=>{
        let  char      = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = "";

        if(length<=0){
            props.showAlert("Please Enter some Valid value","danger");
            return;
        }

        for(let i=0; i<length;i++){
            result += char.charAt(Math.floor(Math.random()*char.length));
        }
        setString(result);
    })

     function generateStringWithSpecialCharacter(){
        let  char      = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789./!@#$%&';
        let result = "";

        if(length<=0){
            props.showAlert("Please Enter some Valid value","danger");
            return;
        }

        for(let i=0; i<length;i++){
            result += char.charAt(Math.floor(Math.random()*char.length));
        }
        setString(result);
    }

    const upperCase=(()=>{
        setString((prev)=>prev.toUpperCase());
        props.showAlert("Converted to Upper Case","success")
    })

    function lowerCase(){
        setString(string.toLowerCase());
         props.showAlert("Converted to Lower Case","success")
    }

    function copyToClipboard(){
        navigator.clipboard.writeText(string);
         props.showAlert("Copied","success")
    }

  return (
    <div>


        
    <h1>Random String Generator</h1>
    <div className="input-group mb-3">
        <button className="btn btn-outline-secondary" type="button" onClick={generateString} id="button-addon1"
        style={{backgroundColor:mode==='dark'? 'white':'#042743',color:mode==='dark'? 'black':'white' }}>Generate</button>
        <input type="number" className="form-control" placeholder="Enter Number of words to generate" onChange={handleChange} 
        style={{backgroundColor:mode==='dark'? 'white':'#042743',color:mode==='dark'? 'black':'white' }}/>
        <button className="btn btn-primary mb-3 mx-2 my-1" onClick={generateStringWithSpecialCharacter}>With Special Character</button>
        <button className="btn btn-primary mb-3 mx-2 my-1" onClick={upperCase}>Convert to Upper Case</button>
   <button  className="btn btn-primary mb-3 mx-2 my-1" onClick={lowerCase}>Convert to Lower Case</button>
   <button  className="btn btn-primary mb-3 mx-2 my-1" onClick={copyToClipboard}>Copy</button>
   <button  className="btn btn-primary mb-3 mx-2 my-1" onClick={enableMode}>Change Mode</button>
    </div>
    
    <h2>Output</h2>
    <p>{string}</p>
    </div>
  )
}
