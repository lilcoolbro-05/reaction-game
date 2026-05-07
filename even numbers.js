const evenNumbers = [];
let i=0;
    for (i=0; i<=100; i++ ){
        if (i%2===0){
            evenNumbers.push(i);
        }
    }
    document.write("EVEN NUMBERS ARE"+evenNumbers );
    document.write("<br>");
    let sum = evenNumbers.reduce(myFunction);
    
    document.write("The sum of these numbers is: " + sum);

    function myFunction(total, value) {
      return total + value;
    }