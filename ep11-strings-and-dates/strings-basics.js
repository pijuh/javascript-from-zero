const name = "  Wanjiku Kamau ";

const clean = name.trim();
console.log(`[${clean}]`, clean.length);
console.log(clean.toUpperCase());
console.log(clean[0], clean.slice(0, 7));
console.log(clean.includes("Kamau"), clean.startsWith("Wan"));
