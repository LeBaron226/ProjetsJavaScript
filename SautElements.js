function dropElements(arr, func) {
    console.log(arr.slice(0));
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (func(arr[i])) {
            result = arr.slice(i);
            break
        };
    };
    return result
};
console.log(dropElements([1, 2, 3, 4], function(n) {return n >= 3;}));
console.log(dropElements([1, 2, 3, 9, 2], function(n) {return n > 2;}))