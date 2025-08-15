const button=document.querySelectorAll(".allbutton");
const input=document.getElementById("inputbox");
let string="";
let ison=false;
document.getElementById("first").addEventListener("click",()=>{
       ison=false;
       string="";
       input.value="";
       input.placeholder="";
});
document.getElementById("second").addEventListener("click",()=>{
    ison=true;
    input.placeholder="0";

})


button.forEach(element => {
    element.addEventListener("click", (e)=>{
        
        if(!ison)
        {
            alert("Calculator is OFF");
            return;
        }
        
        if(e.target.innerHTML=="="){
            string=eval(string);
            input.value=string;


        }
        else if(e.target.innerHTML=="AC"){
            string="";
            input.value=string;

        }
        else if(e.target.innerHTML=="DEL")
        {
            string=string.substring(0, string.length-1);
            input.value=string;
        }
        else{
            string+=e.target.innerHTML;
            input.value=string;
        
    
}

    });
    
});

