const input = document.querySelector("#screen");

function ac(){
    input.value = "";
}
function cal(x){
    input.value += x;
}
function submit(){
    try{
        input.value = eval(input.value);
    }
    catch(err){
        input.value = "error";
    }
}
