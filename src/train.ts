/* TASK L:
Shunday function yozing, u string qabul qilsin va string ichidagi
hamma so'zlarni chappasiga yozib, so'zlar ketma-ketligini buzmasdan
stringni qaytarsin.
MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";
*/

/*
    kotni bir joyga qoyib fikrlasak

        string tipidagi funksiya tuzishim kere va sozlarga bolishi kere split(" ") 
        sozlarni olishi va harflarga bolishi kere split ("") - faqat qoshtirnoq bosh joysiz
        ornini almashtirib reverse () - qilib , 
        qayta yigish kerk join() qilib va push() qilishi kere



*/

// Yechim

function reverseSentence(gap : string) {
  let sozlar : string[] = gap.split(" ");              
  let natija : string[]= [];

  for (let i = 0; i < sozlar.length; i++) {
    let soz = sozlar[i];                    

    let harflar = soz.split("");             
    harflar.reverse();                       
    let teskari = harflar.join("");          

    natija.push(teskari);                    
  }

  return natija.join(" ");                   
}

console.log(reverseSentence("iomsI aka imzispayamahcrahc ): "));
console.log(reverseSentence("bobur rubob ana amma"));
console.log(reverseSentence("rattaum agbatkam idrob"));  