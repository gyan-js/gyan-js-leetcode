def isPalindrome(x):
    org = x
    rev = 0
    digit = 0
    while(x > 0):
        dig = x % 10
        rev = (rev * 10) + dig
        x //= 10
    return rev == org


print(isPalindrome(1211))