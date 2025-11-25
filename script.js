let increment = document.getElementById("incBtn");
let decrement = document.getElementById("decBtn");
let error =  document.getElementById("error");
let count = document.getElementById("count");

increment.addEventListener("click",(e)=>{
    let num = Number(count.textContent);
    count.textContent= num+1;
    if(error.style.display="block"){
        error.style.display="none"
    }
    if(clear.style.display="none"){
        clear.style.display="inline";
    }
    if(decrement.disabled){
        decrement.disabled=false;
    }
})

decrement.addEventListener("click",(e)=>{
    let num = Number(count.textContent);
    if(num>0){
        count.textContent= num-1;
    }
    else{
        count.textContent = "0";
    error.style.display="block"
    clear.style.display="none";
    decrement.disabled=true;
    }
})

let clear = document.getElementById("clearBtn");

clear.addEventListener("click",(e)=>{
    count.textContent = "0";
    error.style.display="block"
    clear.style.display="none";
    decrement.disabled=true;

})

