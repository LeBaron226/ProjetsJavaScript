function generatePassword(long) {
    let word = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    let results = [];
    for (let i = 1; i <= long; i++) {
        let index = Math.floor(Math.random() * word.length);
        results.push(word[index]);
    };
    let result = results.join("");
    return result
};
let password = generatePassword(8);
console.log(`Generated password: ${password}`);