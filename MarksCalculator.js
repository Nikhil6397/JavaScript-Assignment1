// Q8. Marks Calculator
// Shyam has got his marks in three subjects as A�, B�, and C�(out of 100).Write a program to
// calculate his total marks and his average.
// Note: You have to complete Sum and Average functions. No need to take any input.
// Input Format
// The input contains three numbers A�, B�and C�.
// Output Format
// Return the required result.
// Constraints
// 0≤A,B,C≤1000≤�,�,�≤100
// Example
// Sample Input
// 50 20 100
// Sample Output
// 170 56.67

function Sum(a, b, c) {
    return a + b + c;
}

function Average(a, b, c) {
    return (a + b + c) / 3;
}

let a = 50, b = 20, c = 100;

let sum = Sum(a, b, c);
let average = Average(a, b, c);

console.log(sum);
console.log(average);