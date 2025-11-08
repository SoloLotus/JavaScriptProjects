// /////////////////////////////////////////////////
// /////////////////////////////////////////////////
// // BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
  type: 'premium',
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
  type: 'standard',
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
  type: 'premium',
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
  type: 'basic',
};

const accounts = [account1, account2, account3, account4];
const movements = account1.movements;

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

// 1 - add the account's money to a list
const displayMovements = function (movements, sort = false) {
  containerMovements.innerHTML = ''; // Deletes everything in the div
  ///////////////////////////////////////////////
  // 172 - sorting

  const movs = sort ? movements.slice().sort((a, b) => a - b) : movements;
  ///////////////////////////////////////////////

  movs.forEach(function (mov, i) {
    const type = mov > 0 ? 'deposit' : 'withdrawal';

    const html = `
        <div class="movements__row">
          <div class="movements__type movements__type--${type}">${
      i + 1
    } ${type}</div>
          <div class="movements__value">${mov}€</div>
        </div>`;

    // NEW METHOD = .insertAdjecentHTML adds code to htms

    containerMovements.insertAdjacentHTML('afterbegin', html); // beforebegin, afterbegin, beforeend, afterend
  });
};
// displayMovements(account1.movements);

///////////////////////////////////////////////////////////////
// 160 - balance

const calcDisplayBalance = function (acc) {
  // creating a new property inside of each account (balance)
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);
  labelBalance.textContent = `${acc.balance} €`;
};
// calcDisplayBalance(account1.movements);

//////////////////////////////////////////////////////////////
// 162 - chaining methods

calcDisplaySummary = function (acc) {
  const incomes = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = `${incomes} €`;

  const outcomes = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = `${Math.abs(outcomes)} €`;

  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(deposit => (deposit * acc.interestRate) / 100) // each account have their interest value
    .filter((int, i, arr) => {
      console.log(arr);
      return int >= 1;
    })
    .reduce((acc, mov) => acc + mov, 0);

  labelSumInterest.textContent = `${interest} €`;
};
// calcDisplaySummary(account1.movements);

//////////////////////////////////////////////////////////////
// 158 - Computing Usernames
const createUsernames = function (accs) {
  // doing Side effect, we created all of this just to add a new property to accounts, called username.
  accs.forEach(function (acc) {
    // We use forEach because we already have an array of accounts and we don't need to copy and create a new array out of it, so just mutating the original
    acc.username = acc.owner // creating new .username and doing all the work
      .toLowerCase()
      .split(' ') // cause of split we created an array of words, which on we can apply .map method and the use join
      .map(name => name[0]) // returning
      .join('');
  });
};
createUsernames(accounts);
console.log(accounts);

//////////////////////////////////////////////////////////////
// Update info
const updadeUI = function (currentAccount) {
  // DISPLAY MOVEMENTS
  displayMovements(currentAccount.movements);

  // DISPLAY BALANCE
  calcDisplayBalance(currentAccount);

  //DISPLAY SUMMARY
  calcDisplaySummary(currentAccount);
};

//////////////////////////////////////////////////////////////////
// 165 - Implemention LogIn
let currentAccount;

btnLogin.addEventListener('click', function (e) {
  // Prevent form from submitting
  e.preventDefault();
  console.log('LOGIN');

  currentAccount = accounts.find(
    acc => acc.username === inputLoginUsername.value
  );
  console.log(currentAccount);

  if (currentAccount?.pin === Number(inputLoginPin.value)) {
    console.log('LOGIN');
    // DISPLAY UI AND WELCOME MESSAGE (WHAT WE NEED TO DO)
    labelWelcome.textContent = `Welcome back, ${
      currentAccount.owner.split(' ')[0]
    }`;
    containerApp.style.opacity = 100;

    // CLEAR INPUT FIELDS
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();

    updadeUI(currentAccount);
  }
});

////////////////////////////////////////////////////////////
// 166 - Transfer Money

btnTransfer.addEventListener('click', function (e) {
  e.preventDefault(); // so it won't refresh a page
  const amount = Number(inputTransferAmount.value);
  const receiverAcc = accounts.find(
    acc => acc.username === inputTransferTo.value
  ); //Seeking for acc
  // console.log(amount, receiverAcc);

  inputTransferAmount.value = inputTransferTo.value = ''; // to clean the input fields

  if (
    amount > 0 &&
    receiverAcc &&
    currentAccount.balance >= amount &&
    receiverAcc?.username !== currentAccount.username
  ) {
    console.log('Transfer Valid');
    // doing the transfer
    currentAccount.movements.push(-amount);
    receiverAcc.movements.push(amount);

    updadeUI(currentAccount);
  }
});
// 169 - close and every

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();

  const amount = Number(inputLoanAmount.value);

  if (amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    // Add movement
    currentAccount.movements.push(amount);

    // Update UI
    updadeUI(currentAccount);
  }
});

//////////////////////////////////////////////////////////////
// 167 - findIndex Method (deleting account)
btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  // console.log('Delete');

  if (
    inputCloseUsername.value === currentAccount.username &&
    Number(inputClosePin.value) === currentAccount.pin
  ) {
    const index = accounts.findIndex(
      acc => acc.username === currentAccount.username
    );

    // delete accout
    accounts.splice(index, 1);

    // Hide UI

    containerApp.style.opacity = 0;
  }

  inputCloseUsername.value = inputClosePin.value = ''; // to clean the input fields. We write it inly after if(), cause if we don't, it will just won't work cause we are clearing the fields before if checks something
});

let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount.movements, !sorted);
  sorted = !sorted;
});
///////////////////////////////////////////////////////////////////////
// 174 - Creating and filling arrays

////////////////////////////////////////////////
// let's imagine we have the deposits and witdrowals but we don't have them in our code, only inside user-interface

// labelBalance.addEventListener('click', function (e) {
//   const movementsUI = Array.from(
//     document.querySelectorAll('.movements__value'),
//     element => Number(element.textContent.replace('€', ''))
//   );
//   // Array.from(arrayLike, mapFunction)

//   // console.log(
//   //   movementsUI.map(element => Number(element.textContent.replace('€', '')))
//   // );
//   // We can just simply put it inside the Array.from(1, here) in 'here' position, cause it's a map position and will do map if we put function in that position
//   console.log(movementsUI);

//   // but you can create array even like this

//   const movementsUI2 = [...document.querySelectorAll('.movements__value')];

//   // but you have to apply map() by yourself

//   console.log(movementsUI2.map(el => Number(el.textContent.replace('€', ''))));
// });

///////////////////////////////////////////////////////////////////////
// 173 - grouping arrays

// const groupedByActivity = Object.groupBy(accounts, acc => {
//   const movementsCount = acc.movements.length;

//   if (movementsCount >= 8) return 'very active';
//   if (movementsCount >= 4) return 'active';
//   if (movementsCount >= 1) return 'moderate';
//   return 'inactive';
// });
// console.log(groupedByActivity);

// const groupedAccounts = Object.groupBy(accounts, acc => acc.type);
// console.log(groupedAccounts);

///////////////////////////////////////////////////////////////////////
// 170 - flat and flatMap
// const accountMovements = accounts.map(acc => acc.movements);

// console.log(accountMovements);
// const allMovements = accountMovements.flat();
// console.log(allMovements);
// const overallBalance = allMovements.reduce((acc, mov) => acc + mov, 0);
// console.log(overallBalance);

// const overallBalanceChaining = accounts
//   .map(acc => acc.movements)
//   .flat()
//   .reduce((acc, mov) => acc + mov, 0);
// console.log(overallBalanceChaining);

// // flatMap
// const overallBalanceChaining2 = accounts
//   .flatMap(acc => acc.movements) //goes only one level deep
//   .reduce((acc, mov) => acc + mov, 0);
// console.log(overallBalanceChaining2);

///////////////////////////////////////////////////////////////////////
// // 169 - some&every methods

// // EQUALITY
// console.log(movements.includes(-130));

// // SOME :CONDITION (TRUE = any of the elements satisfy condition)
// console.log(movements.some(mov => mov === -130));

// const anyDeposits = movements.some(mov => mov > 0);
// console.log(anyDeposits);

// // EVERY (TRUE = all elements satisfy condition)
// console.log(movements.every(mov => mov > 0)); //false
// console.log(account4.movements.every(mov => mov > 0)); //true

// // Separate CALLBACK
// const deposit = mov => mov > 0;
// console.log(movements.some(deposit));
// console.log(movements.every(deposit));
// console.log(movements.find(deposit));
// console.log(movements.filter(deposit));

//////////////////////////////////////////////////////////////
// 168 - findLast & findLastIndex methods

// console.log(movements);
// const lastWithdrawal = movements.findLast(mov => mov < 0);
// // starts from the end of the arrays
// console.log(lastWithdrawal);

// const latestLargeMovementsIndex = movements.findLastIndex(
//   mov => Math.abs(mov) > 1000
// );

// console.log(latestLargeMovementsIndex);
// console.log(
//   `Your latest large movement was ${
//     movements.length - latestLargeMovementsIndex - 1
//   } movements ago`
// );

////////////////////////////////////////////////////////////
// 164 - find method
// const account = accounts.find(acc => acc.owner === 'Jessica Davis');
// console.log(account);

// let accountFor; // we’ll store the found account here

// for (const acc of accounts) {
//   if (acc.owner === 'Jessica Davis') {
//     accountFor = acc;
//     break; // stop after finding the first match (like .find)
//   }
// }
// console.log(account);

/////////////////////////////////////////////////////////////
// 162 - magic of chaining methods
// const movements = account1.movements;
// const eurToUsd = 1.1;

// //
// const totalDepositUSD = movements
//   .filter(mov => mov > 0) // returns array
//   .map((mov, i, arr) => {
//     console.log(arr); // to check result of previous operation
//     return mov * eurToUsd;
//   }) // returns array
//   .reduce((acc, mov) => acc + mov, 0); // returns value !
// console.log(totalDepositUSD);

////////////////////////////////////////////////////////
// CHALLANGE - 1;
// const checkDogs = function (dogsJulia, dogsKate) {
//   // const shallowCopy = dogsJulia.slice(1, -2);
//   // console.log(shallowCopy);

//   const copy = dogsJulia.slice();
//   copy.splice(0, 1);
//   copy.splice(-2);

//   // const newArr = [...shallowCopy, ...dogsKate];
//   const newArr = copy.concat(dogsKate);

//   newArr.forEach(function (value, i, arr) {
//     value > 2
//       ? console.log(
//           `Dog number ${i + 1} is an adult, and is ${value} years old`
//         )
//       : console.log(`Dog number ${i + 1} is still a puppy :)`);
//   });
// };

// const dogsJulia = [3, 5, 2, 12, 7];
// const dogsKate = [9, 16, 6, 8, 3];

// checkDogs(dogsJulia, dogsKate);
// console.log('\n');
// const dogs2 = [9, 16, 6, 8, 3];
// const dogs3 = [10, 5, 6, 1, 4];
// checkDogs(dogs2, dogs3);

////////////////////////////////////////////////
// CHALLANGE 2
// const calcAverageHumanAge = function (arr) {
//   //1
//   const HumanAge = arr.map(function (dog) {
//     if (dog <= 2) {
//       return dog * 2;
//     } else {
//       return dog * 4 + 16;
//     }
//   });
//   console.log(HumanAge);
//   //2
//   const exclude = HumanAge.filter(function (dog) {
//     if (dog >= 18) return dog;
//   });
//   console.log(exclude);

//   //3
//   // const sum =
//   //   exclude.reduce(function (acc, dog) {
//   //     return acc + dog; // you have to return it so acc could update
//   //   }, 0) / exclude.length;

//   const average = exclude.reduce(
//     (acc, age, i, arr) => acc + age / arr.length,
//     0
//   );

//   console.log(average);

//   return average;
// };

// const avg1 = calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
// const avg2 = calcAverageHumanAge([16, 6, 10, 5, 6, 1, 4]);

// console.log(avg1, avg2);

// ///////////////////////////////////////////////////////////////
// // challange 3
// const calcAverageHumanAge = function (arr) {
//   // //1
//   // const HumanAge = arr.map(function (dog) {
//   //   if (dog <= 2) {
//   //     return dog * 2;
//   //   } else {
//   //     return dog * 4 + 16;
//   //   }
//   // });
//   // console.log(HumanAge);
//   // //2
//   // const exclude = HumanAge.filter(function (dog) {
//   //   if (dog >= 18) return dog;
//   // });
//   // console.log(exclude);

//   // const average = exclude.reduce(
//   //   (acc, age, i, arr) => acc + age / arr.length,
//   //   0
//   // );

//   const finale = arr
//     .map(dog => (dog <= 2 ? dog * 2 : dog * 4 + 16))
//     .filter(dog => dog >= 18)
//     .reduce((acc, dog, i, arr) => acc + dog / arr.length, 0);

//   console.log(finale);

//   return finale;
// };

// calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
// calcAverageHumanAge([16, 6, 10, 5, 6, 1, 4]);

////////////////////////////////////////////////
// CHALLANGE 4

// const breeds = [
//   {
//     breed: 'German Shepherd',
//     averageWeight: 32,
//     activities: ['fetch', 'swimming'],
//   },
//   {
//     breed: 'Dalmatian',
//     averageWeight: 24,
//     activities: ['running', 'fetch', 'agility'],
//   },
//   {
//     breed: 'Labrador',
//     averageWeight: 28,
//     activities: ['swimming', 'fetch'],
//   },
//   {
//     breed: 'Beagle',
//     averageWeight: 12,
//     activities: ['digging', 'fetch'],
//   },
//   {
//     breed: 'Husky',
//     averageWeight: 26,
//     activities: ['running', 'agility', 'swimming'],
//   },
//   {
//     breed: 'Bulldog',
//     averageWeight: 36,
//     activities: ['sleeping'],
//   },
//   {
//     breed: 'Poodle',
//     averageWeight: 18,
//     activities: ['agility', 'fetch'],
//   },
// ];
// //1
// const huskyWeight = breeds.find(dog => dog.breed === 'Husky').averageWeight;
// console.log(huskyWeight);

// //2
// const dogBothActivities = breeds.find(
//   dog => dog.activities.includes('running') && dog.activities.includes('fetch')
// ).breed;
// console.log(dogBothActivities);

// //3
// const allActivities = breeds.flatMap(dog => dog.activities);
// console.log(allActivities);

// //4
// const uniqueActivities = [...new Set(allActivities)];
// console.log(uniqueActivities);

// //5
// // const swimmingAdjacent = uniqueActivities.filter(act => act !== 'swimming');
// // console.log(swimmingAdjacent);

// const swimmingAdjacentTeacher = [
//   ...new Set(
//     breeds
//       .filter(dog => dog.activities.includes('swimming'))
//       .flatMap(dog => dog.activities)
//       .filter(acti => acti !== 'swimming')
//   ),
// ]; // you missunderstood, you had to find those who have swimming and get rid of swimming inside them

// //6
// console.log(breeds.every(dog => dog.averageWeight > 10));

// //7
// console.log(breeds.some(dog => dog.activities.length >= 3));

// //8 BONUS
// const acti = breeds.filter(dog => dog.activities.includes('fetch'));
// console.log(acti).map(dog => dog.averageWeight);

// const maxWeight = Math.max(...acti);
// console.log(maxWeight);
