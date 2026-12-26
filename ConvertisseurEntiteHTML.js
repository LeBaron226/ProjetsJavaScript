function convertHTML(str) {
    let words = str.split("");
    let res = [];
    for (let word of words) {
        let val = word;
        if (word === "&") {
            val = "&amp;";
        } else if (word === "<") {
            val = "&lt;";
        } else if (word === ">") {
            val = "&gt;";
        } else if (word === "\"") {
            val = "&quot;";
        } else if (word === "\'") {
            val = "&apos;";
        };
        res.push(val);
    };
    let result = res.join("");
    return result
};