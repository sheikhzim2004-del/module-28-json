const person = {
    name: 'shamim',
    age: 22,
    fruit: 'apple',
    isRich: false,
    friends: ['rakib', 'shagor', 'rana', 'muaj', 'jim'],
    roll: 25,
    money: 25000,
}
console.log(person, typeof person);

//JSON => js object with notation
//json.stringigy => string
//json.perse => object

const personJson = JSON.stringify(person); //object kea string korte
console.log(personJson, typeof personJson); 

const perseJson = JSON.parse(personJson); //string kora json kea abar object korte
console.log(perseJson)