/*
TASK Q:

Shunday function yozing, u 2 ta parametrga ega bo'lib
birinchisi object, ikkinchisi string bo'lsin.
Agar qabul qilinayotgan ikkinchi string, objectning
biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda
*/


/*
  fikrlab oseeeekkkkkkk
  1 - funksiya tuzib ikkita parametr qabul qisin
  2- obejctni birror bir propertisi demak object.keys ni ishlatsam
  3- demak agar 1 === 2 ga
*/
// yechim 

function hasProperty(obj: object, soz: string): boolean {
  const nomlar = Object.keys(obj);

  for (const nom of nomlar) {
    if (nom === soz) {
      return true;
    }
  }

  return false;
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); 
console.log(hasProperty({ name: "Ali", age: 25 }, "age"));          
console.log(hasProperty({ name: "Vali", age: 25 }, "phone"));        
console.log(hasProperty({ name: "Ali", age: 25 }, "Ali"));          
console.log(hasProperty({ name: "Qori", age: 25 }, "Name"));        
console.log(hasProperty({ title: "Lavash", price: 0 }, "price"));   // 0 ham property xd

/*
  Traditional FD   =>  SSR  =>  EJS
  Modern FD        =>  SPA   =>  REACT
*/

/*
TASK P:

Parametr sifatida yagona object qabul qiladigan function yozing.
Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]
*/
/*
  1- funsksiya tuzaman
  2-yagona object qabul qilsin 
  3-nested array sifatida convert qiladikan type ni ishlataman yoki interface object.intries
  4- natija ham array demak array ichida array chiqishi kere
*/
// yechim
/*
type juftlik = [string, any];

function objectToArray(obj: object): juftlik[] {
  return Object.entries(obj);
}

console.log(objectToArray({ a: 10, b: 20 })); 
*/
/*
TASK O:

Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
Qolganlari nested bo'lib yoki type'lari number emas.
*/

/*
  demak kotni bir joyga qoyib oylansal
  1- funksiya tuzishim kere
  2- ixarxil qiymat qabul qilsin deyilgan demak any boladi
  3- lekin sonlar yigindisi deyilyapti demak funksiya ozi number typeda
  4- deme avval itemlarni array ichidan bitta bitta aylantirib
  5- number typelari bolsa oshalarni dastlabki qiymatga qoshib borishi kere

*/

// yechim:
/*
function calculateSumOfNumbers(array: any[]): number {
  let sum = 0;
  for (const item of array) {
    if (typeof item === "number") {
      sum = sum + item;
    }
  }
  return sum;
}

console.log(calculateSumOfNumbers([16, 100, "10", { son: 10 }, true, 30, "140"])); // 146 chqiishi kere

*/
/*
TASK N:

Shunday function yozing,
 u string qabul qilsin 
 va string palindrom yani togri oqilganda ham,
  orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab 
  boolean qiymat qaytarsin.

MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;
*/

/*
  Kotni bir joyg qoyib algoritmini tuzsak
  1-funksiya tuzamiz type boolin bolishi va string parametrli bolsin
  2- sozlarni harfga ajratib bitta ozgaruvchiga tenglasak
  3- osha ozgaruvchini massivini teskari reverse qilsak
  4- yangi ozgaruvchiga tenglab qayta birlashtiramiz
  5- osha birlashgan holati asl parametrga teng bolishiga qarab ture qaytarsin
*/
// yechim : 
/*
function palindromCheck(soz: string): boolean {
  let harflar = soz.split("");      
  harflar.reverse();               
  let teskari = harflar.join("");  
      
  if (soz === teskari) {
    return true;
  } else {
    return false;
  }


}

console.log(palindromCheck("dad"));  // true
console.log(palindromCheck("son"));  // false
console.log(palindromCheck("amma"));
console.log(palindromCheck("mamma"));
console.log(palindromCheck("bobur"));
*/
/* 
TASK M: 

Shunday function yozing, 
u raqamlardan tashkil topgan array qabul qilsin 
va array ichidagi har bir raqam uchun raqamni ozi 
va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, 
hosil bolgan objectlarni array ichida qaytarsin.

MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

*/

/*
    FIKRlavosek kotni bir joyga qoyib
    1- obyekt qanday tuzilishga egani blishini belgilab
    2- funksiyani tuzib
    3- bitta bosh massiv yaratamizda, ichini sikls bilan toldirish uchun
    4- ketdi sikl har bir indexni ichiga kirib chiqadi
    5- har sikl aylanganda bosh massivga bittadan qoshib ketsa push() -bilan
    6- psha push ichiga {. .} kiritgan qiymatini obyektga aylantirib returnda qaytarib berishi kerak

    */

    /*
type Square = { 

    number: number; 
    square: number 

};

function getSquareNumbers(raqamlar: number[]): Square[] {
  let natija: Square[] = [];

  for (let i = 0; i < raqamlar.length; i++) {
    let raqam = raqamlar[i];
    natija.push({ number: raqam, square: raqam * raqam });
  }

  return natija;
}

console.log(getSquareNumbers([1, 2, 3, 4, 5]));

*/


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
/*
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
console.log(reverseSentence("rattaum agbatkam idrob"));  */