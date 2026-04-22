function clearScreen(){
    document.getElementById("result").value=""
}

function setScreenValue(value){
    const r=document.getElementById("result")
    if(r.value=="enter an expression" || r.value=="invalid expression"){
        r.value=""
    }else{
        r.value+=value
    }
}

function calculateResult(){
    const result= document.getElementById("result")
    const expression=result.value.trim()

    if (expression===""){
        result.value="enter an expression"
        return
    }
    try{
        result.value=eval(expression)
    }
    catch(e){
        result.value="invalid expression"
    }
}