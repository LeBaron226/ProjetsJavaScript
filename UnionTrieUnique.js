function uniteUnique(tab1, tab2, ...tabRest) {
    let result = [];
    for (let num of tab1) {
        if (result.includes(num) === false) {
            result.push(num);
        };
    };
    for (let num of tab2) {
        if (result.includes(num) === false) {
            result.push(num);
        };
    };
    for (let i = 0; i < tabRest.length; i++) {
        for (let num of tabRest[i]) {
            if (result.includes(num) === false) {
                result.push(num);
            };
        };
    };
    return result
};