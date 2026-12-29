function destroyer(tab, ...rest) {
    let result = tab.filter(x => rest.includes(x) === false);
    return result
};
console.log(destroyer([1, 2, 3, 5, 1, 2, 3], 2, 3));
console.log(destroyer( ["possum", "trollo", 12, "safari", "hotdog", 92, 65, "grandma", "bugati", "trojan", "yacht"], "yacht", "possum", "trollo", "safari", "hotdog", "grandma", "bugati", "trojan" ));
console.log(destroyer([2, 3, 2, 3], 2, 3));