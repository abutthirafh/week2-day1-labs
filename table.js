const number = 7; // You can change this to any number

console.log(`Times table for ${number}:`);

for (let i = 1; i <= 12; i++) {
  const result = number * i;
  // Using template literals "7 x 3 = 21"
  console.log(`${number} x ${i} = ${result}`);
}
