// let user = {
//     name: 'pavlo',
//     age: 15,
//     hobby: 'reading',
//     premium: true
// };

// user.mood = 'happy';

// user.hobby = 'volleyball';

// user.premium = false;

// for (let key of Object.keys(user)) {
//     console.log(`${key}: ${user[key]}`);
// }




// function countProps(obj) {
//     return Object.keys(obj).length;
// }

// const user = {
//     name: 'pavlo',
//     age: 15,
//     hobby: 'gym',
//     premium: true 
// };

// console.log(countProps(user));




// function findBestEmployee(employees) {
//     let bestEmployee = '';
//     let maxTasks = 0;

//     for (let employee in employees) {
//         if (employees[employee] > maxTasks) {
//             maxTasks = employees[employee];
//             bestEmployee = employee;
//         }
//     }

//     return bestEmployee;
// }

// const employees = {
//     serhii: 30,
//     samir: 45,
//     artem: 25,
//     nikita: 50
// };

// console.log(findBestEmployee(employees));




// function countTotalSalary(employees) {
//     let totalSalary = 0;

//     for (let employee in employees) {
//         totalSalary += employees[employee];
//     }
//     return totalSalary;
// }

// const employees = {
//     pavlo: 1000,
//     petro: 1200,
//     misha: 950,
//     ivan: 1400
// };

// console.log(countTotalSalary(employees));




// function getAllPropValues(arr, prop) {
//     return arr.map(obj => obj[prop]);
// }

// const users = [
//     { name: 'anton', age: 15, hobby: 'football' },
//     { name: 'dima', age: 16, hobby: 'basketball' },
//     { name: 'sasha', age: 17, hobby: 'volleyball' }
// ];

// console.log(getAllPropValues(users, 'name'));
// console.log(getAllPropValues(users, 'hobby'));
// console.log(getAllPropValues(users, 'age'));




// function calculateTotalPrice(products, productName) {
//     const product = products.find(p => p.name === productName);
//     return product ? product.price * product.quantity : 0;
// }

// const products = [
//     { name: 'Apple', price: 20, quantity: 3 },
//     { name: 'Banana', price: 10, quantity: 5 },
//     { name: 'Mango', price: 15, quantity: 2 },
// ];

// console.log(calculateTotalPrice(products, 'Apple'));
// console.log(calculateTotalPrice(products, 'Mango'));
// console.log(calculateTotalPrice(products, 'Pear'));