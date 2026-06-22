var romanToInt = function(s) {
    const symb = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000
    }
    let total = 0
    for(let i = 0; i < s.length; i++ ) {
        let number = symb[s[i]]
        let nextNumber = symb[s[i + 1]]
        if (nextNumber > number) {
            total -= number
        } else {
            total += number
        }
    }
    return total
};

console.log(romanToInt("MCDLXXXVIII"))
