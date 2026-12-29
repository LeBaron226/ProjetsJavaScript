function smallestCommons(tab) {
    let result;
    tab.sort((a,b) => a - b);
    let newTab = [];
    for (let i = tab[0]; i < tab[1] + 1; i++) {
        newTab.push(i)
    }
    let num = tab[1];
    while (result === undefined) {
        if (newTab.every((chif) => num % chif === 0)) {
            result = num;
        } else {
            num += tab[1];
        };
    };
    result = num;
    return result
};
console.log(smallestCommons([1, 5]));
console.log(smallestCommons([2, 10]));
console.log(smallestCommons([23, 18]));