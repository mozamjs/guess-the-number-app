
const input = document.getElementById("input");
const result = document.getElementById("result");

 let random = Math.ceil(Math.random()*10);
 let attempts = 0;
 
input.addEventListener("keydown", function(event){
    if(event.key === "Enter")
    {
        Guessthenum();
    }
    if(event.key === "Escape")
    {
        input.value = "";
        result.innerHTML = "";
    }

} );


function Guessthenum()
{
        let userinput = Number(input.value);
         attempts ++;


         if(!userinput || userinput > 10 || userinput < 1)
            {
                 result.innerHTML = "❌ Enter a number between 1 and 10";
                 return;
            }

         if (userinput === random)
        {
           result.innerHTML = `🎉 You WON in ${attempts} attempts..!`;
           input.disabled = true;
        }
        else if (userinput === random - 1 || userinput === random + 1)
        {
            result.innerHTML = "🔥 Very Close..!"
        }
        else{
            result.innerHTML = "😢 you lose..!"
        }

}