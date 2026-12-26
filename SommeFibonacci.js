function sumFibs(num) {
    let result = 0;
    let fib0 = 0;
    let fib1 = 1;
    let numFib = [0, 1];
    do {
        fib1 += fib0;
        numFib.push(fib1);
        fib0 = fib1 - fib0; 
    } while (fib1 < num);
    for (let number of numFib) {
        if (number % 2 != 0 && number <= num) {
            result += number;
        };
    };
    return result
};

console.log(sumFibs(1));
console.log(sumFibs(1000));
console.log(sumFibs(4));
console.log(sumFibs(75024));