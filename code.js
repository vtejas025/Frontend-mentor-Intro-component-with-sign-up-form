let click=document.querySelector("button");
let inputs=document.querySelectorAll("input");
let count=0;
let email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
click.addEventListener("click",()=>{
    if(count===0){
        for(let i=0;i<inputs.length;i++){
            if(inputs[i].value.length===0){
                let p=document.createElement("p");
                p.textContent=inputs[i].placeholder+' cannot be empty';
                p.style.color="red";
                p.style.margin=0;
                p.style.textAlign="right";
                inputs[i].insertAdjacentElement('afterend',p);
                inputs[i].classList.toggle("img");
                count+=1;
            }
        }
        if(count>0){
            return;
        }
        if(email.test(inputs[2].value)===false && inputs[2].value.length!==0){
            let p=document.createElement("p");
            p.textContent='Looks like this is not an email';
            p.style.color="red";
            p.style.margin=0;
            inputs[2].insertAdjacentElement('afterend',p);
            inputs[2].classList.toggle("img");
            count+=1;
        }
        else{
            for(let i=0;i<inputs.length;i++){
                inputs[i].value='';
            }
        }
    }
})
inputs.forEach((n)=>{
    n.addEventListener("click",()=>{
        if(n.classList.contains("img")){
            n.classList.toggle("img");
            count-=1;
            let p=n.nextElementSibling;
            p.remove();
        }
    })
})
