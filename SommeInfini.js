function sumAll(tab) {
    let tab1 = [];
    let result = 0;
    if (tab[0] < tab[1]) {
        for (let i = tab[0]; i <= tab[1]; i++) {
            tab1.push(i);
        };
    } else {
        for (let j = tab[1]; j <= tab[0]; j++) {
            tab1.push(j);
        };
    };
    for (let num of tab1) {
        result += num;
    };
    return result
};