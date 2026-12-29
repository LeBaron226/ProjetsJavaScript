function getIndexToIns(tab, num) {
    tab.sort((a,b) => a - b);
    console.log(tab);
    let newTab = [...tab];
    newTab.push(num);
    newTab.sort((a,b) => a - b);
    let index = newTab.findIndex(tab => tab === num);
    console.log(index);
    return index
};

getIndexToIns([9, 4, 5, 6], 7);