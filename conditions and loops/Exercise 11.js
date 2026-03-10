let str = "Hello World".toLowerCase();
let vowels = 0;
let consonants = 0;

for (let i = 0; i < str.length; i++) {

  let char = str[i];

  if ("aeiou".includes(char)) {
    vowels++;

  } else if (char >= 'a' && char <= 'z') {
    consonants++;
  }

}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);