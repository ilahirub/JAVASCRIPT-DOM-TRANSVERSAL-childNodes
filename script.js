//! step 1.Select the outer div using its ID
const outerDiv = document.getElementById("outerDiv");
// console.log(outerDiv);

//! step 2.Navigate to the first child, which is a text Node
const firstChildEl = outerDiv.childNodes[0];

// console.log(firstChildEl);

//! step 2.Navigate to the first child, which is a innerDiv
const innerDiv = outerDiv.childNodes[1];
// console.log(innerDiv);

//! step 2. Select the first child of the inner div
const innerDivFirstEl = innerDiv.childNodes[0];
// console.log(innerDivFirstEl);

//! step 2. Select the second child of the inner div
const nestedList = innerDiv.childNodes[1];
console.log(nestedList);
