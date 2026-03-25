// function calculateFactorial() {

//             let num = document.getElementById("numberInput").value;
//             num = Number(num);

//             if (num < 0) {
//                 alert("Please enter a positive number");
//                 return;
//             }

//             let factorial = 1;

//             for (let i = 1; i <= num; i++) {
//                 factorial = factorial * i;
//             }

//             document.getElementById("resultBox").value = factorial;
//         }


function FactorialNumber() {
    let InputNum = document.getElementById("InputNum").value;
    InputNum = Number(InputNum);

    if ( InputNum < 0) {
        alert("Please Enter a Possitive Number!");
        return;
    }

    let Factorial = 1;
    for (let i = 1; i <= InputNum; i++) {
        Factorial = Factorial *i;
    }
    document.getElementById("OutputNum").value = Factorial; 
}