import React, {useState} from 'react'

export default function Textform(props) {
  const handleonchange=(event)=>{
    console.log("on change");
    setText(event.target.value);


  }
   const handleUpclick=()=>{
    //console.log("upper text was clicked"+ text );
    
    let newText=text.toUpperCase();
    setText(newText);
    props.ShowAlert("converted to uppercase","success")
  }
  const handleDownclick=()=>{
    //console.log("Lower text was clicked"+ text );
    
    let newText=text.toLowerCase();
    setText(newText);
    props.ShowAlert("converted to lowercase","success")
  }
  const handleClearclick=()=>{
  
    
    let newText=' ';
    setText(newText);
    
    
   props.ShowAlert("Text is cleared","success")

  }
  const handleCopy=()=>{
    console.log("i am copy")
    var text=document.getElementById("My box");
    text.select();
    text.setSelectionRange(0,9999)
    navigator.clipboard.writeText(text.value)

  }
  const [text,setText]=useState('');
 // text="new text"//wrong way to update state
  //settext("new text")//right way to update state
  return (
    <>
    <div className="container" style={{color:props.mode==='dark'?'white':'#042743'}}>
      <h1>{props.heading}</h1>
 
<div className="mb-3">

<textarea className="form-control" value={text} onChange={handleonchange}
 style={{backgroundColor:props.mode==='dark'?'grey':'white',color:props.mode==='dark'?'white':'#042743'}} id="My box" rows="5"></textarea>
</div>
<button type="button" className="btn btn-success mx-1" onClick={handleUpclick}>Convert to UpperCase</button>
<button type="button" className="btn btn-success mx-1" onClick={handleDownclick}>Convert to LowerCase</button>
<button type="button" className="btn btn-success mx-1" onClick={handleClearclick}>Clear text</button>
<button type="button" className="btn btn-success mx-1" onClick={handleCopy}>Copy text</button>


</div>
<div className="container my-3" style={{color:props.mode==='dark'?'white':'#042743'}}>
  <h2>Your Text Summary</h2>
  <p>{text.split(" ").length}words and {text.length}characters</p>
  <p>{0.008*text.split(" ").length}minutes read</p>
  <h3>Preview</h3>
  <p>{text.length>0?text:"Enter text to preview"}</p>

</div>
</>


  )
}


