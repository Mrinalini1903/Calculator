let input = document.querySelector('input');
let btn = document.querySelectorAll('button');
let del = document.getElementById('backspace');

let str="";
let arr=Array.from(btn);
arr.forEach((btn)=> {
    btn.addEventListener('click',(e)=> {
        if(e.target.innerHTML== '=')
        {
             str = str.replace(/%/g, '/100');
            let result=eval(str);

             if (typeof result === "number") {
            str = parseFloat(result.toFixed(4));
            str = result.toString();
            input.value=str;
    }
        }
        else if(e.target.innerHTML== 'C')
            {
            str="";
            input.value=str;
        } 
         else if(e.target.id=="backspace")
            {
                str=str.substring(0,str.length-1);
                input.value=str;
             
        } 
        else{
        str+=e.target.innerHTML;
        input.value=str;
        }
    }) 
})