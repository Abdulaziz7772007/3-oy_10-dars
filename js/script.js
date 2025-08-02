// ================================
//        OSON MASALALAR (7 ta)
// ================================

// 1-masala
// Berilgan arrayga bitta qiymat qoâ€˜shing.
// Foydalanish: push()
let arr = [1, 2, 3, 4, 5]
// function addToEnd(arr, value) {
//   // Qani yozingchi bu qiymatni oxiriga ðŸ‘€
// 	arr.push(value);
// 	console.log(arr);
// }
// addToEnd(arr, 6)

// 2-masala
// Arrayning oxirgi elementini olib tashlang.
// Foydalanish: pop()
let numbers = [10, 20, 30, 40, 50]
// function removeLast(arr) {
//   // Kim oxirgi? Yozmayman, siz toping ðŸ˜‰
// 	console.log(arr.pop());
// 	console.log(arr);
// }
// removeLast(numbers);

// 3-masala
// Array boshiga yangi element qoâ€˜shing.
// Foydalanish: unshift()

// let fruits = ['apple', 'banana', 'cherry'];

// function addToStart(arr, value) {
//   // Boshidan boshlab yuramiz, yozingchi ðŸ‘€
// 	arr.unshift(value);
// 	console.log(arr);
// }
// addToStart(fruits, 'anar');

// 4-masala
// Arrayning birinchi elementini olib tashlang.
// Foydalanish: shift()

// let vegitables = ['carrot', 'potato', 'onion'];

// function removeFirst(arr) {
//   // Peshqadamni haydamoqchimisiz? Kod bilan bajaring ðŸ’¨
// 	console.log(arr.shift());
// 	console.log(arr);
// }
// removeFirst(vegitables);

// 5-masala
// Stringdagi boâ€˜sh joylarni olib tashlang.
// Foydalanish: trim()

// let text = "   Salom, dunyo!   ";

// function cleanString(str) {
//   // Tarash-tarash, tozalab tashlang âœ‚ï¸
// 	console.log(str.trim());
// }
// cleanString(text);

// 6-masala
// Berilgan string katta harflarga oâ€˜tkazilsin.
// Foydalanish: toUpperCase()

// let message = "salom, javascript!";

// function shout(str) {
//   // Qichqiring! Lekin faqat kod bilan ðŸ™ƒ
// 	console.log(str.toUpperCase());
// }
// shout(message);

// 7-masala
// Massivda qiymat bor-yoâ€˜qligini tekshiring.
// Foydalanish: includes()

// let cars = ['BMW', 'Audi', 'Mercedes'];

// function hasValue(arr, value) {
//   // Bor yoâ€˜q, tekshiring... lekin kod bilan ðŸ”
// 	if (arr.includes(value)) {
// 		console.log(`Arrayda "${value}" mavjud.`);
// 	} else {
// 		console.log(`Arrayda "${value}" mavjud emas.`);
// 	}

// }
// hasValue(cars, 'BMW');
// hasValue(cars, 'Toyota');

// ================================
//     Oâ€˜RTACHA DARAJADAGI MASALALAR (7 ta)
// ================================

// 8-masala
// Berilgan soâ€˜z "a" harfi bilan boshlanishini tekshiring.
// Foydalanish: startsWith()

// let word = "banana";

// function startsWithA(str) {
//   // Harflarning sardori kimligini aniqlang ðŸ‘‘
// 	if (str.startsWith("a")) {
// 		console.log(`"${str}" so'zi "a" harfi bilan boshlanadi.`);
// 	} else {
// 		console.log(`"${str}" so'zi "a" harfi bilan boshlanmaydi.`);
// 	}
// }
// startsWithA(word);

// 9-masala
// Berilgan array ichida "apple" borligini aniqlang.
// Foydalanish: includes()

// let fruits = ['banana', 'orange', 'apple', 'grape'];

// function containsApple(arr) {
//   // Meva ichidan olmani toping ðŸŽ
// 	if (arr.includes('apple')) {
// 		console.log("Arrayda 'apple' mavjud.");
// 	} else {
// 		console.log("Arrayda 'apple' mavjud emas.");
// 	}

// }
// containsApple(fruits);

// 10-masala
// Object ichidagi barcha kalitlarni arrayga aylantiring.
// Foydalanish: Object.keys()

// let user = {
// 	name: "Abdulaziz",
// 	age: 18,
// 	country: "Uzbekistan"
// }

// function getKeys(obj) {
//   // Kalitni toping, eshikni oching! ðŸ—ï¸
// 	console.log(Object.keys(obj))
// }
// getKeys(user);

// 11-masala
// Object ichidagi barcha qiymatlarni arrayga oâ€˜tkazing.
// Foydalanish: Object.values()

// let user = {
// 	name: "Abdulaziz",
// 	age: 18,
// 	country: "Uzbekistan"
// }

// function getValues(obj) {
//   // Qiymat izlaymiz ðŸ’¸
// 	console.log(Object.values(obj));
// }
// getValues(user);

// 12-masala
// String ichidagi barcha boâ€˜sh joylarni olib tashlang.
// Foydalanish: replaceAll(" ", "")

// let words = "Salom,   dunyo!   ";

// function removeSpaces(str) {
//   // Joy yoâ€˜q, harf koâ€˜p! ðŸ”¡
// 	console.log(str.replaceAll(" ", ""));
// }
// removeSpaces(words);

// 13-masala
// Arrayning teskari koâ€˜rinishini qaytaring.
// Foydalanish: reverse()

// let numbers = [1, 2, 3, 4, 5];

// function reverseArray(arr) {
//   // Orqaga buriling, orqagaaa! â†©ï¸
// 	console.log(arr.reverse())
// }
// reverseArray(numbers);

// 14-masala
// Object.entries orqali objectni key-value arrayga aylantiring.
// Foydalanish: Object.entries()

// let person = {
// 	name: "Ali",
// 	age: 25,
// 	city: "Tashkent"
// };

// function objectToEntries(obj) {
//   // Har bir kalit-qiymatni juftlab oling ðŸ‘¯
// 	console.log(Object.entries(obj));
// }
// objectToEntries(person);

// ================================
//         QIYIN MASALALAR (7 ta)
// ================================

// 15-masala
// Object ichida "admin" degan key bormi?
// Foydalanish: hasOwnProperty()

// let user = {
// 	name: 'Abdulaziz',
// 	age: 18,
// 	admin: true,
// }

// function hasAdmin(obj) {
// 	// Hali ham yashirinib yurgan adminni toping ðŸ”
// 	if (obj.hasOwnProperty('admin')) {
// 		console.log('Admin mavjud.')
// 	} else {
// 		console.log('Admin mavjud emas.')
// 	}
// }
// hasAdmin(user)

// 16-masala
// Stringning oxirgi 3 ta harfini ajrating.
// Foydalanish: slice()

// let text = 'Assalomu alaykum'

// function lastThree(str) {
// 	// Oxirgi uchlikni e'tiborsiz qoldirmang ðŸŽ¯
// 	console.log(str.slice(-3))
// }
// lastThree(text)

// 17-masala
// Object.entries() + fromEntries() orqali object ichidagi "age" qiymatiga 1 qoâ€˜shing.

let person = {
	name: "Ali",
	age: 25,
	country: "Uzbekistan"
}

function increaseAge(obj) {
	// Yosh yashiringan, toping va koâ€˜paytiring ðŸ‘¶âž•
	
	let entries = Object.entries(obj);

}

// 18-masala
// Stringni ichidagi har bir boâ€˜shliqdan keyin vergul qoâ€˜shing.
// Masalan: "salom dunyo" => "salom, dunyo"

// let word = "Salom dunyo"

// function addComma(str) {
// 	// Gaplar orasiga chiroyli nuqta-vergullar qoâ€˜shamiz âœ’ï¸
// 	console.log(str.replaceAll(" ", ", "))
// }
// addComma(word)

// 19-masala
// Massivda oxirgi boâ€˜lib qayerda "banana" turganini toping.
// Foydalanish: lastIndexOf()

// let fruits = ["ananas", 'banana', 'apple', 'banana', 'anor']

// function lastBananaIndex(arr) {
// 	// Oxirgisi qayerda? Bananalardan shubhalanamiz ðŸŒ
// 	console.log(arr.lastIndexOf("banana"))
// }
// lastBananaIndex(fruits)

// 20-masala
// Massivda 2-dan 5-gacha boâ€˜lgan elementlarni kesib oling.
// Foydalanish: slice()

// let cars = ['BMW', 'Mersades', 'Audi', 'Toyota', 'Dodge', 'Supra', 'Rolls Royce']

// function sliceMiddle(arr) {
// 	// Oâ€˜rtadagi boâ€˜limni ajratib oling ðŸ“¦
// 	console.log(arr.slice(2, 5))
// }
// sliceMiddle(cars)

// 21-masala
// String ichida "javascript" soâ€˜zini "JS" bilan almashtiring.
// Foydalanish: replaceAll()

// let text = "Assalomu alaykum javascriptga xush kelibsiz. Bix bilan javascriptni tez va oson o'rganing. Albatta javascript eng yaxshi tillardan biri "

// function shortenJS(str) {
// 	// Uzun soâ€˜zlardan qutulamiz, qisqacha ayting ðŸ§
// 	console.log(str.replaceAll("javascript", "JS"))
// }
// shortenJS(text)
