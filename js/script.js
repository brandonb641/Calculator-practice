
function toScreen(buttonvalue) {
    screen = document.getElementById("display");
    screen.value += buttonvalue;

}

function calculate() {
  if (screen.value === "" || screen.value == "undefined"){
    screen.value = "0";

 }
 else {
    screen.value = eval(screen.value);

  }
}

function remember(){
 memory = document.getElementById("memory");
 if(memory.value){
    toScreen(memory.value);
 }
 else if(screen.value != ''){
    memory.value = screen.value;
    screen.value = '';
}
}

function remember(){} 