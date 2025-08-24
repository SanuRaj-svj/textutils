import { useState } from 'react';
 import './Appa.css'; 
 import Navbar from"./component/Navbar" 
 import Textform from"./component/Textform"
  import About from"./component/About"
   import Alert from"./component/Alert" 
    function App() { 
        const toggleMode=()=>{
             if(mode==="light"){ 
                setmode('dark');
                 document.body.style.backgroundColor='#042743';
                  ShowAlert("dark mode is enabled","success") }
             else{
                 setmode('light');
                  document.body.style.backgroundColor='white';
                   ShowAlert("light mode is enabled","success") } }
                    const[mode,setmode]=useState('light')
                     const[alert,setAlert]=useState(null); 
                     const ShowAlert=(message,type)=>{ 
                        setAlert({ msg:message, type:type })
                         setTimeout(()=>{ setAlert(null); },3000); }
         return (
             <> 
              <Navbar title="TextUtils" Abouttext="AboutUs" mode={mode} toggleMode={toggleMode}/>
               <Alert alert={alert}/> 
               <div className="container my-2"> 
{<Textform ShowAlert={ShowAlert} heading="Enter The Text To Analyse" mode={mode}/>}  
</div>
</>
)
}
 export default App;
               