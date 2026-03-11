function isPalindrome(Palindrome) {
    let og = Palindrome;
    let reverse = 0;

    while (Palindrome > 0) {
        let lastDigit = Palindrome % 10;
        reverse = (reverse * 10) + lastDigit;
        Palindrome = (Palindrome / 10) | 0;
    }
    if (og == reverse) {
        console.log(og + " is a palindrome.");
    } else {
        console.log(og + " is not a palindrome.");
    }   
}
isPalindrome(12321);
isPalindrome(12345);
