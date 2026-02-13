
let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");




buttons.forEach(button => {
   button.addEventListener("click", () => {
    const value = button.innerText;

    if (value === "C") {
        display.value = "";
    } 
    else if (value === "=") {
      display.value = eval(display.value);
    } 
    else {
       display.value += value;
    }
  });
});


