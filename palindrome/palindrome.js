var isPalindrome = function(x) {
    reverse = 0
    original = x
    while (x > 0){
        digit = x % 10
        x = Math.floor(x / 10)
        reverse = (reverse * 10) + digit
    }
   return reverse == original
};

console.log(isPalindrome(122)) 