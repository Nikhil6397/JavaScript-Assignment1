// Q4.Find the first digit of a 4 digit number 
// You are provided a four digit number N only. Your task is to print out the first digit of that 
// number.
// Note: You have to complete First_Digit function. No need to take any input.
// Input Format 
// The first line contains one four digit natural number N�.
// Output Format 
// Return the required result.
// Constraints 
// 1000≤N≤99991000≤�≤9999
// Example 
// Sample Input 
// 4567
// Sample Output 
// 4

function firstDigit(num) {
    if (num < 0)
        return
    if (num >= 1000 && num <= 9999) {
        while (num >= 10) {
            num /= 10;
        }
        // return Math.floor(num);
        console.log(Math.floor(num));
    }
}

// console.log(firstDigit(3589));