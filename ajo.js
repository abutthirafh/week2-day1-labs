const members = 10;
const weeklyContribution = 5000;
const totalWeeks = 10;

// The total pot is the same each week
const weeklyPot = members * weeklyContribution;

console.log(`Ajo Program: ${members} members, paying ₦${weeklyContribution} each.`);

// Loop through each week
for (let week = 1; week <= totalWeeks; week++) {

  // Determine which member collects.
  let collector = week % members;
  
  // If modulo returns 0, it means the last member (10) is collecting
  if (collector === 0) {
    collector = members;
  }

  console.log(`Week ${week}: Member ${collector} collects ₦${weeklyPot}`);
}

// Print total pot at the end (Total collected over 10 weeks)
const totalPotOverTime = weeklyPot * totalWeeks;
console.log(`\nTotal pot collected over ${totalWeeks} weeks: ₦${totalPotOverTime}`);
