let count = 0;

for (let i = 1; i <= 100; i++) {
  // Check if the remainder is 0 when divided by 3
  if (i % 3 === 0) {
    count++;
  }
}
console.log(`There are ${count} numbers between 1 and 100 that divide by 3 with nothing left over.`);