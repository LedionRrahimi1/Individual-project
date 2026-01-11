'use-strict'

//////////////////////
// BANKIST APP
/////////////////////

const ardiAccount = {
    owner: 'Ardian Syla',
    movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
    interestRate: 1.2,
    pin: 1111
}

const andiAccount = {
    owner: 'Andi Haziri',
    movements: [300, 550, -200, 4000, -655, -140, 170, -1300, 1000],
    interestRate: 1.1,
    pin: 2222
}

const lediAccount = {
    owner: 'Ledion Rrahimi',
    movements: [350, 450, -500, 5000, -1655, -240, 1170, -1300],
    interestRate: 1.15,
    pin: 9999
}

const accounts = [ardiAccount, lediAccount, andiAccount]

const displayMovements = (movements, sort = false) => {
    document.querySelector('.movements').innerHTML = '';

    const movs = sort ? movements.slice().sort((a, b) => a - b) : movements

    movs.forEach(function (mov, i) {
        let days = Math.trunc(Math.random() * 10) + 1
        const htmlElement = `
            <div class="movement__row">
                <div class="movements__type movements__type--${mov > 0 ? 'deposit' : 'withdrawal'}">${i + 1} ${mov > 0 ? 'deposit' : 'withdrawal'}</div>
                <div class="movements__date"> ${days} days ago</div>
                <div class="movements__value">${Math.abs(mov)}</div>
            </div>
        `
        document.querySelector('.movements').insertAdjacentHTML("afterbegin", htmlElement)
    })
}

const arr = [1, 2, 34, 5]

console.log("forEach")
arr.forEach((vlera, indeksi, array) => {
    console.log(vlera)
})

console.log("map")
arr.map((vlera, indeksi, array) => {
    console.log(vlera);
})

const euro = [100, 130, 140]
const dollaret = euro.map(vlera => vlera * 1.1)
console.log(euro, dollaret)

// const movementsEUR = []
// for(const mov of ardiAccount.movements) {
//     movementsEUR.push(mov * 0.96)
// }

// const movementsToEuro = ardiAccount.movements.map((value, index, array) => {
//     console.log(value, index, array)
//     return value * 0.96;
// })

const movementsToEuro = ardiAccount.movements.map(mov => mov * 0.96)

console.log(ardiAccount.movements, movementsToEuro)
// displayMovements(movementsToEuro)

const pershkrimet = movementsToEuro.map((val, i) => {
    return `Ne levizjen ${i + 1} ju keni ${val > 0 ? 'deposituar' : 'terhequr'} ${val} euro`
})
console.log(pershkrimet);

// it does not work like expected because
// map function in each iteration return a value
// in case nothing to return, it returns undefined
const depositsMap = movementsToEuro.map((vlera) => {
    if (vlera > 0) {
        return vlera
    }
})
console.log("deposits with map:", depositsMap)

const depositsFor = []
for (const val of movementsToEuro) {
    if (val > 0) {
        depositsFor.push(val)
    }
}
console.log("deposits with for:", depositsFor)

// const deposits = movementsToEuro.filter((val) => {
//     return val > 0
// })
const deposits = movementsToEuro.filter(val => val > 0)
console.log("deposits with filter:", deposits)

const terheqjet = movementsToEuro.filter(vlera => vlera < 0)
console.log("terheqjetEURO:", terheqjet)

let shumaForEach = 0;
movementsToEuro.forEach(vlera => {
    console.log(shumaForEach)
    shumaForEach += vlera;
})
console.log("shumaForEach:", shumaForEach)

// const shuma = movementsToEuro.reduce((mbledhesi, curr, i, arr) => {
//     console.log(mbledhesi)
//     return mbledhesi + curr
// }, 14)
const shuma = movementsToEuro.reduce((grumbulluesi, curr) => grumbulluesi + curr, 0)
console.log("shumaReduce:", shuma)

const displayBalance = function (acc) {
    acc.balance = acc.movements.reduce((acc, curr) => acc + curr, 0)
    document.querySelector('.balance__value').textContent = `${acc.balance}$`
}

console.log(ardiAccount)

const calcAverageHumanAge = function (ages) {
    const humanAgesLong = ages.map((age) => {
        if (age <= 2) {
            return age * 2;
        } else {
            return 16 + age * 4;
        }
    })
    const humanAges = ages.map(age => age <= 2 ? age * 2 : 16 + age * 4)
    console.log(humanAges)
    const adults = humanAges.filter(age => age >= 18)
    console.log("adults:", adults)
    const sum = adults.reduce((acc, curr) => acc + curr, 0)
    console.log("avg:", sum / adults.length)

    const avg = ages
        .map(age => age <= 2 ? age * 2 : 16 + age * 4)
        .filter(age => age >= 18)
        .reduce((acc, curr, i, arr) => acc + curr / arr.length, 0)

    console.log("average:", avg)

    // return avg

    return ages
        .map(age => age <= 2 ? age * 2 : 16 + age * 4)
        .filter(age => age >= 18)
        .reduce((acc, curr, i, arr) => acc + curr / arr.length, 0)
}

const test1 = [5, 2, 4, 1, 15, 8, 3];

calcAverageHumanAge(test1)

const euroTransactions = [100, -250, 300, 600, 650, -100]

// how much is total deposits in dollar

// 1. get only deposits
const euroDeposits = euroTransactions.filter(vlera => vlera > 0)
console.log("euroDeposits:", euroDeposits)
// 2. convert to dollars
const depositsDollar = euroDeposits.map(deposit => deposit * 1.1)
console.log("depositsDollar:", depositsDollar);
// 3.calculate the sum of dollars
const dollarDepositsSum = depositsDollar.reduce((acc, curr) => acc + curr, 0)
console.log("dollarDepositsSum:", dollarDepositsSum)

const dollarsDepositSum = euroTransactions
    .filter(vlera => vlera > 0) // 1. get only deposits
    .map(deposit => deposit * 1.1) // 2. convert deposits to dollars
    .reduce((acc, curr) => acc + curr, 0) // 3.calculate the sum of dollars

console.log("dollarsDepositSum Chain:", dollarsDepositSum)

// Find maximum of deposits
let maxFor = euroTransactions[0];
for (const t of euroTransactions) {
    if (t > maxFor) {
        maxFor = t;
    }
}
console.log("maxFor:", maxFor)

// Find minimum of transactions from array euroTransactions
let minFor = euroTransactions[0]
for (const t of euroTransactions) {
    if (t < minFor) minFor = t
}
console.log("minFor:", minFor)

const maxLong = euroTransactions.reduce((acc, curr) => {
    if (curr > acc) {
        return curr;
    } else {
        return acc
    }
}, euroTransactions[0])
const max = euroTransactions
    .reduce((acc, curr) => curr > acc ? curr : acc, euroTransactions[0])

console.log("max:", max)

const calcDisplaySummary = function (acc) {
    const income = acc.movements
        .filter(mov => mov > 0)
        .reduce((acc, curr) => acc + curr, 0)
    document.querySelector('.summary__value--in').textContent = `${income}$`

    const outcome = acc.movements
        .filter(mov => mov < 0)
        .reduce((acc, curr) => acc + curr, 0)
    document.querySelector('.summary__value--out').textContent = `${Math.abs(outcome)}$`

    const interest = acc.movements
        .filter(mov => mov > 0)
        .map(mov => (mov * acc.interestRate) / 100)
        .reduce((acc, curr) => acc + curr, 0)
    document.querySelector('.summary__value--interest').textContent = `${interest}$`
}

const updateUI = function (acc) {
    // 1. Display the transactions of the account:
    displayMovements(acc.movements);

    // 2. Diplay the balance
    displayBalance(acc)

    // 3. Display the summary
    calcDisplaySummary(acc)
}

updateUI(ardiAccount)

const setUsernames = function (accounts) {
    accounts.forEach(acc => {
        // const ownerToLower = acc.owner.toLowerCase()
        // const ownerNmaeSplited = ownerToLower.split(' ')
        // const ownerInitialsArr = ownerNmaeSplited.map(name => name[0])
        // const ownerUsername = ownerInitialsArr.join('')
        // acc.username = ownerUsername

        // same as

        acc.username = acc.owner // ex : Ledion Rrahimi
            .toLowerCase() // 'ledion rrahimi '
            .split(' ') // ['ledion' , 'rrahimi']
            .map(element => element[0]) // ['l', 'r']
            .join('') // 'lr'
    })
}
setUsernames(accounts)

console.log("accounts", accounts);

let loggedInAcc;

document.querySelector('.login__btn').addEventListener('click', function (event) {
    // Prevent form from submitting
    event.preventDefault();

    const username = document.querySelector('.login__input--user').value
    if (!username) {
        console.log(`Please set the username!`)
        return;
    }

    const pass = document.querySelector('.login__input--pin').value;
    if (!pass) {
        console.log(`Please set the pass!`)
        return;
    }

    loggedInAcc = accounts.find(acc => acc.username === username)
    if (!loggedInAcc) {
        console.log(`Account with username ${username} doesn't exist!`);
        return;
    }

    if (loggedInAcc.pin !== Number(pass)) {
        console.log(`Invalid credentials!`);
        return;
    }

    document.querySelector('.welcome').textContent = `Welcome back ${loggedInAcc.owner.split(' ')[0]
        } !!`

    document.querySelector('.app').style.opacity = 1;
    document.querySelector('.login__input--user').value = ''
    document.querySelector('.login__input--pin').value = ''

    updateUI(loggedInAcc);
})

document.querySelector('.form_btn--transfer').addEventListener('click', function (e) {
    e.preventDefault()

    const transferToUsername = document.querySelector('.form__input--to').value
    if (!transferToUsername) {
        console.log("Please set username to the account to transfer money to");
        return;
    }

    const valueToTransfer = document.querySelector('.form__input--amount').value
    if (!valueToTransfer) {
        console.log("Please specify the amont");
        return;
    }

    const accountToTransferMoney = accounts.find(acc => acc.username === transferToUsername)
    if (!accountToTransferMoney) {
        console.log(`Account with usename ${transferToUsername} doesn't exist!`);
        return;
    }

    const valueToTransferNr = Number(valueToTransfer)
    if (valueToTransferNr < 0) {
        console.log('Value must be positive');
        return;
    }

    if (valueToTransferNr > loggedInAcc.balance) {
        console.log("You are broke");
        return;
    }

    loggedInAcc.movements.push(-valueToTransferNr)
    accountToTransferMoney.movements.push(valueToTransferNr)

    updateUI(loggedInAcc)
})

document.querySelector('.form_btn--close').addEventListener('click', function (e) {
    e.preventDefault();

    const confirmUserInput = document.querySelector('.form_input--user').value
    if (!confirmUserInput) {
        console.log("Please confirm the username");
        return;
    }

    const confirmPinInput = document.querySelector('.form__input--pin').value;
    if (!confirmPinInput) {
        console.log("Please confirm the pin");
        return;
    }

    if (confirmUserInput !== loggedInAcc.username || Number(confirmPinInput) !== loggedInAcc.pin) {
        console.log("Invalid credentials");
        return;
    }

    const indexOfClosed = accounts.findIndex(acc => acc.username == loggedInAcc.username)
    accounts.splice(indexOfClosed, 1);

    document.querySelector('.form_input--user').value = '';
    document.querySelector('.form__input--pin').value = '';
    document.querySelector('.app').style.opacity = '0';
})

document.querySelector('.form_btn--loan').addEventListener('click', (e) => {
    e.preventDefault();

    const loanAmount = document.querySelector('.form__input--loan--amount').value
    if (!loanAmount) {
        console.log("Please specify the loan amount!");
        return;
    }

    const loanAmountNr = Number(loanAmount)
    if (loanAmountNr < 0) {
        console.log("Loan amount must be positive");
        return;
    }

    const letLoan = loggedInAcc.movements.some(transaksioni => transaksioni >= loanAmountNr * 0.1);
    if (!letLoan) {
        console.log("You must have a transaction that is at least 10% of your loan request");
        return
    }

    loggedInAcc.movements.push(loanAmountNr)

    updateUI(loggedInAcc)
})


/////////////////
// Array 
/*
let array = ['a', 'b', 'c', 'd', 'e']

// array.push('e');
// array.push('f');

// console.log(array.pop())

console.log(array)

// slice
// Returns a copy of a section of an array. For both start and end, a negative index can be used to indicate an offset from the end of the array. For example, -2 refers to the second to last element of the array.
console.log(array.slice(2)) // ['c', 'd', 'e']

const cde = array.slice(2);
console.log("cde:", cde);
console.log("array:", array)

const shembulli1 = [6, 8, 9, 89, 12, 56, 68, 99]
// shkruani kodin i cili e ruan nje array te re qe i perfshine te gjithe numrat 
// nga array shembulli1 nga indeksi 3 -- pa e perdorur metoden slice()
// hint: perdorni for loop, metoden push()

let newShembulli1 = []
for(let i = 3; i < shembulli1.length; i++) {
    // console.log(i, shembulli1[i]);
    newShembulli1.push(shembulli1[i])
}
console.log(newShembulli1)
// rezultati duhet te jete: [89, 12, 56, 68, 99]

let newShembulli2 = []
for(let i = 1; i < 4; i++) {
    newShembulli2.push(shembulli1[i])
}
console.log(newShembulli2);

let newShembulli2Slice = array.slice(1, 4)
console.log(newShembulli2Slice)
console.log(shembulli1.slice(1, 4))

console.log("lastElement:", array[array.length - 1])
console.log("lastElement as array:", array.slice(-1))

console.log("1 before lastElement as array:", array.slice(-2)[0])
console.log(array.slice(-2, -1))
console.log(array.slice(0, -1)) // nga i pari deri te i parafundit

// kopijimi i vargut te plote
console.log(array.slice())
console.log([...array])

// SPLICE
// Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.
// @param start — The zero-based location in the array from which to start removing elements.
// @param deleteCount — The number of elements to remove.

array.splice(-1)
console.log(array)

let arr = ['a', 'b', 'g', 'h']

array.splice(2, 2)
console.log(array)

array.push('c')
array.push('d')
array.push('e')
console.log(array)

// Reverses the elements in an array in place. This method mutates the array and returns a reference to the same array.
console.log(array.reverse())
console.log(array)
array.reverse()
console.log(array)


const abc = ['a', 'b', 'c']
const def = ['d', 'e', 'f']

let abcdef = []
for (let i = 0; i < abc.length; i++) {
    abcdef.push(abc[i])
}
for (let i = 0; i < def.length; i++) {
    abcdef.push(def[i])
}

console.log(abcdef);

// Combines two or more arrays. This method returns a new array without modifying any existing arrays.
const abcdefNew = abc.concat(def)
console.log(abcdefNew);

const abcdefV2 = [...abc, ...def]
console.log(abcdefV2);

// Adds all the elements of an array into a string, separated by the specified separator string.
const emriArray = ['a', 'r', 'd', 'i', 'a', 'n']
const emriStr = emriArray.join()
console.log(emriStr)// a, r, d, i, a, n

console.log(emriArray[2]) // d
console.log(emriArray.at(2)) // elementi i trete
console.log(emriArray.at(-1)) // elementi i fundit


console.log('argjendi'.at(0)) // printohet elementi i pare i emrit argjendi
console.log('argjendi'.at(-1)) // printohet elementi i fundit i emrit argjendi

const movement = [200, 100, -150, 4000, -2000, 5000, -2300]
for(const levizja in movement) {
    console.log(levizja, movement[levizja])
}

// Returns an iterable of key, value pairs for every entry in the array
for( const [i, levizja] of movement.entries()) {
    if(levizja > 0) {
        console.log(`Ne levizjen ${i + 1} ju keni deposituar ${levizja} euro`)
    } else {
        console.log(`Ne levizjen ${i + 1} ju keni terhequer ${Math.abs(levizja)} euro`);
    }
}

console.log("FOREACH")
movement.forEach(function (levizja, i, array) {
    if(levizja > 0) {
        console.log(`Ne levizjen ${i + 1} ju keni deposituar ${levizja} euro`)
    } else {
        console.log(`Ne levizjen ${i + 1} ju keni terhequer ${Math.abs(levizja)} euro`);
    }
})

console.log("foreach -> one parameter")
movement.forEach(function (levizja, index, array) {
    console.log(levizja, index, array)
})

console.log("arrow function inside foreach");
movement.forEach((levizja, i)=>{
    console.log(levizja, i)
})

const currencies = new Map([
    ['USD', 'United States Dollar'],
    ['EUR', 'Euro'],
    ['LEK', 'Leku shqiptar']
])

currencies.set('RUB', 'Russian money')

currencies.forEach(function (value, key, map) {
    console.log(`${key}: ${value}`)
})


const veturat = new Map();

veturat.set("01-123-AB", "Mercecdes")

console.log("a ka golf", veturat.has("Golf")) // false
console.log("a ka 01-123-AB", veturat.has("01-123-AB")) // false
if (veturat.has("01-123-AB")) {
    console.log("ekzistoon dhe vetura eshte: ", veturat.get("01-123-AB"))
} else {
    console.log("Vetura nuk ekziston");
}

veturat.forEach((value, key) => {
    console.log(`${key}: ${value}`)
})

currencies.delete('RUB')
console.log("////////");
currencies.forEach(function (value, key, map) {
    console.log(`${key}: ${value}`)
})

console.log("////////");
console.log(currencies.get('USD'))

const emratUnique = new Set(["ardian", "andi", "endrit", "endrit"])
console.log("emratUnique: ", emratUnique);
emratUnique.add("ardian")
console.log("emratUnique: ", emratUnique);
emratUnique.forEach(value => console.log(value))

console.log("set entries for loop")
for (const [a] of emratUnique.entries()) {
    console.log(a);
}
*/

// Find function
const arrfind = [1, 2, 3]

let numriKerkuar = 4;
let numriGjetur;
for (const nr of arrfind) {
    if (nr == numriKerkuar) {
        numriGjetur = numriKerkuar;
    }
}

if (!numriGjetur) {
    console.log("Nuk e kemi gjetur numrin ", numriKerkuar);
} else {
    console.log("Numri gjetur eshte numri ", numriGjetur);
}

const obj1 = { name: 'Ardian' }
const obj2 = { name: 'Andi' }
const obj3 = { name: 'Ledi' }
const obj4 = { name: 'Burim' }
const obj5 = { name: 'Eris' }

const arrFindObjs = [obj1, obj2, obj3, obj4, obj5]
console.log("objects in class:", arrFindObjs)

const findByName = 'Endrit'
let accFound;
for (const obj of arrFindObjs) {
    if (obj.name === findByName) {
        accFound = obj;
        break;
    }
}
console.log("account found", accFound)

const accountFound = arrFindObjs.find(acc => acc.name === findByName)
console.log("Account found new:", accountFound)

////////////////////////////////////////////
// Find index

const elementet = [1, 4, 56, 56];

// indexOf works just for primitive value elements, string, number ..
console.log(elementet.indexOf(1), "indexOf1")

let indexOfBurim = -1;
for (let i = 0; i < arrFindObjs.length; i++) {
    console.log(i, arrFindObjs.at(i));
    if (arrFindObjs.at(i).name == 'Burim') {
        indexOfBurim = i;
        break;
    }
}
console.log("Index of Burim is: ", indexOfBurim);

indexOfBurim = arrFindObjs.findIndex(acc => acc.name === 'Burim')
console.log("Index of Burim is: ", indexOfBurim);

// SOME function
// is there any?

const transaksionet = [200, 100, -100, 50]
const kerkesaPerKredi = 2001;

let kaTeDrejte = false;
for (const transaksioni of transaksionet) {
    if (transaksioni >= kerkesaPerKredi * 0.1) {
        kaTeDrejte = true;
        break;
    }
}
console.log(`${kaTeDrejte ? 'Ka te drejte per kredi' : 'Nuk ka te drejte'}`);

kaTeDrejte = transaksionet.some(transaksioni => transaksioni >= kerkesaPerKredi * 0.1)
console.log(`${kaTeDrejte ? 'Ka te drejte per kredi' : 'Nuk ka te drejte'}`);

const kaTerheqje = transaksionet.some(t => t < 0)
console.log(`${kaTerheqje ? 'Ka terhequr para te pakten nje here' : 'Nuk ka terhequr para kurre'}`);

// every

const deposit = d => d > 0
const areTransactionsOnlyDeposits = transaksionet.every(deposit)
console.log(`${areTransactionsOnlyDeposits ? 'transactions are only deposits' : 'there are also withdrawals'}`);

const depositsInTransactions = transaksionet.filter(deposit)
const areDepositsOnlyDeposits = depositsInTransactions.every(deposit)
console.log(`${areDepositsOnlyDeposits ? 'deposits are only deposits' : 'there are also withdrawalss'}`);



const terheqjett = t => t < 0
const janeTerhequr = transaksionet.every(terheqjett)
console.log(`${janeTerhequr ? 'jane terhequr' : 'nuk jane terhequr'}`);


let allAreDeposits = true
for (const transaction of transaksionet) {
    if (transaction < 0) {
        allAreDeposits = false
        break
    }
}

// flat and flatMap
const llogariteMeTransaksione = [[100, [200, [500, -100]]], [2000, -1000], [200, 400, -300]]
const allTransactions = llogariteMeTransaksione.flat()
console.log("allTransactions", allTransactions);

// [{a :[1, 2, 3]}] -> [[1,2,3]]

const accumulator = (acc, curr) => acc + curr
const accountsTransactions = accounts.map(acc => acc.movements)
const allAccountsTransactions = accountsTransactions.flat()
//const overallSum = allAccountsTransactions.reduce((acc + curr) => acc + curr , 0)
//console.log("overallSum", overallSum);

//const overallSumChain = accounts.map(acc => acc.movements).flat().rerduce(accumulator, 0)
//console.log("overalSumChain", overallSumChain);

const overallSumOneStep = accounts.flatMap(acc => acc.movements).reduce(accumulator, 0)
console.log("overallsumonestep", overallSumOneStep);

// sort method

const owners = ['Andi', 'Ledion', 'Burim', 'Ardian']
console.log("sorted owners", owners.sort());
console.log("owners now", owners);

const movementsToBeStarted = [100, 300, 200, 400, -150, 1200, -700]
console.log(movementsToBeStarted);
movementsToBeStarted.sort() // it doesnt work like this number
console.log(movementsToBeStarted);

// DESC
// if callback functions returns:
// positive -> switch order
// negative -> keep order

// ASC
// if callback vunctions returns:
// positive -> keep order
// negative -> switch order

//movementsToBeStarted.sort((a, b) => {
//    if(a > b) return 34355
//    if(a < b) return -4383
//})

//movementsToBeStarted.sort((a, b) => {
//  if(a > b) return a - b
//  if(a < b) return a - b
//})

//movementsToBeStarted.sort((a, b) => {
//   return a - b
//})
movementsToBeStarted.sort((a, b) => a - b)
console.log("ASC", movementsToBeStarted);

movementsToBeStarted.sort((a, b) => b - a)
console.log("DESC", movementsToBeStarted);


let sorted = false
document.querySelector('.btn--sort').addEventListener('click', function () {
    displayMovements(loggedInAcc.movements, !sorted)
    sorted = !sorted
})

const highestTranscation = accounts.
    flatMap(acc => acc.movements).
    sort((a, b) => b - a)[0]
console.log(highestTranscation);

const lowestTransaction = accounts
    .flatMap(acc => acc.movements)
    .sort((a, b) => a - b)[0]
console.log(lowestTransaction);
//accounts.forEach(acc => {
//   acc.balance = acc.movements.reduce((acc, curr) => acc + curr , 0)
//})
//const sortedAccounts = accounts.sort((acc1, acc2) => acc2.balance - acc1.balance)
//console.log("sortedAccounts", sortedAccounts);


const sortedAccounts = accounts.map(acc => {
    acc.balance = acc.movements.reduce((acc, curr) => acc + curr, 0)
    return acc
}).sort((acc1, acc2) => acc2.balance - acc1.balance)
console.log(sortedAccounts);

const allTransactionsHere = accounts
    .flatMap(acc => acc.movements)
    .filter(t => t > 1000).length
console.log("Transactions higher than 1000 -> ", allTransactionsHere);

const numOfTransactionsMore1000 = accounts
    .flatMap(acc => acc.movements)
    .reduce((count, curr) => curr > 1000 ? ++count : count, 0)
console.log("numOfTransactionsMore1000", numOfTransactionsMore1000);


let a = 5
a = a + 1
console.log("a", a);
a = ++a
console.log("a", a);

// 1. find the sum of all deposits of all accounts
// 2. find the sum of all deposits that are more than 1000
// 3. count all deposits that are more than 1000
// 4. find the sum of all withdrawalls for all accounts

// 1.
const sumDeposits = deposits
    .filter(t => t > 0)
    .reduce((acc, curr) => acc + curr, 0)
console.log(sumDeposits);

// 2.

const sumDepositsMoreThan1000 = deposits
    .filter(t => t > 1000)
    .reduce((acc, curr) => acc + curr, 0)
console.log(sumDepositsMoreThan1000);

// 3.

// const allTransactionsHere = accounts
// .flatMap(acc => acc.movements)
// .filter(t => t > 1000).length
// console.log("Transactions higher than 1000 -> ", allTransactionsHere);

// 4.





// 5 


const title = "this is a nice title"

const convert = title
    .toLowerCase() // "this is a nice title"
    .split(' ') // ["this", "is" , "a", "nice" , "title"]
    .map(e => e[0].toUpperCase() + e.slice(1)) // ["This", "Is", "A", "Nice" , "Title"]
    .join(' ')//" This Is A Nice Title"
console.log(convert);

const expectedResponse = "thiS iS A nicE titlE"

const convert2 = title
    .toLowerCase()
    .split(' ')
    .map(e => e.slice[0, e.length - 1] + e[e.length - 1].toUpperCase)
    .join(' ')
console.log(title);

const responsiveResultV2 = title
    .toUpperCase()
    .split()
    .map(word => word.slice(0, word.length - 1).toLowerCase() + word[word.length - 1])
    .join(' ')
console.log(responsiveResultV2);


const firstLastToUpper = title
    .toLowerCase()
    .split(' ')
    .map(word => {
        if (word.length == 1) {
            return word.toUpperCase()
        }
        const ePara = word[0].toUpperCase()
        const mesi = word.slice(1, -1)
        const eFunda = word.at(-1).toUpperCase()

        return ePara + mesi + eFunda
    })
    .join(' ')
console.log(firstLastToUpper);


// Julia and Kate are still studying dogs, and this time they are studying if dogs are eating too much or too little.
// Eating too much means the dog's current food portion is larger than the recommended portion, and eating too little is the opposite.
// Eating an okay amount means the dog's current food portion is within a range 10% above and 10% below the recommended portion (see hint).

// 1. Loop over the array containing dog objects, and for each dog, calculate the recommended food portion and add it to the object as a new property. Do NOT create a new array, simply loop over the array. Forumla: recommendedFood = weight ** 0.75 * 28. (The result is in grams of food, and the weight needs to be in kg)
// 2. Find Sarah's dog and log to the console whether it's eating too much or too little. HINT: Some dogs have multiple owners, so you first need to find Sarah in the owners array, and so this one is a bit tricky (on purpose) 🤓
// 3. Create an array containing all owners of dogs who eat too much ('ownersEatTooMuch') and an array with all owners of dogs who eat too little ('ownersEatTooLittle').
// 4. Log a string to the console for each array created in 3., like this: "Matilda and Alice and Bob's dogs eat too much!" and "Sarah and John and Michael's dogs eat too little!"
// 5. Log to the console whether there is any dog eating EXACTLY the amount of food that is recommended (just true or false)
// 6. Log to the console whether there is any dog eating an OKAY amount of food (just true or false)
// 7. Create an array containing the dogs that are eating an OKAY amount of food (try to reuse the condition used in 6.)
// 8. Create a shallow copy of the dogs array and sort it by recommended food portion in an ascending order (keep in mind that the portions are inside the array's objects)




// HINT 1: Use many different tools to solve these challenges, you can use the summary lecture to choose between them 😉
// HINT 2: Being within a range 10% above and below the recommended portion means: current > (recommended * 0.90) && current < (recommended * 1.10). Basically, the current portion should be between 90% and 110% of the recommended portion.

// TEST DATA:
 const dogs = [
 { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
  { weight: 8, curFood: 200, owners: ['Matilda'] },
  { weight: 13, curFood: 275, owners: ['Sarah', 'John'] },
  { weight: 32, curFood: 340, owners: ['Michael'] }
 ];

// 1. Loop over the array containing dog objects, and for each dog, calculate the recommended food portion and add it to the object as a new property. Do NOT create a new array, simply loop over the array. Forumla: recommendedFood = weight ** 0.75 * 28. (The result is in grams of food, and the weight needs to be in kg)

dogs.forEach(dog => {
   // formula :  recommendedFood 0 weight ** 0.75 *vb28
  // dog['recommmendedFood']= Math.trunc(dog.weight ** 0.75 * 28)
  dog.recommendedFood = Math.trunc(dog.weight ** 0.75 * 28 )
})
console.log("dogs with reccomended food", dogs);

// 2. Find Sarah's dog and log to the console whether it's eating too much or too little. HINT: Some dogs have multiple owners, so you first need to find Sarah in the owners array, and so this one is a bit tricky (on purpose) 🤓s


const sarasDog = dogs.find(dog => dog.owners.includes('Sarah'))
console.log("qeni i Sares", sarasDog);

// nese qeni i sares po ha shume 
// printo qeni i sares po han shume 
// perndryshe printo qeni i sares po han pak

console.log(`qeni i Sars po han ${sarasDog.curFood > sarasDog.recommendedFood ? 'shume' : 'pak'}`);

// 3. Create an array containing all owners of dogs who eat too much ('ownersEatTooMuch') and an array with all owners of dogs who eat too little ('ownersEatTooLittle').


const ownersEatTooMuch = dogs
.filter(dog => dog.curFood > dog.recommendedFood)
.flatMap(dog => dog.owners)
console.log("owners of dogs that ear too much" , ownersEatTooMuch);


const ownersEatTooLittle = dogs
.filter(dog => dog.curFood < dog.recommendedFood)
.flatMap(dog => dog.owners)
console.log("owners of dogs that ear too much" , ownersEatTooLittle);


// 4. Log a string to the console for each array created in 3., like this: "Matilda and Alice and Bob's dogs eat too much!" and "Sarah and John and Michael's dogs eat too little!"

console.log(`${ownersEatTooMuch.join(' and ')}'s dogs eat to much`);


// 5. Log to the console whether there is any dog eating EXACTLY the amount of food that is recommended (just true or false)
const eatExactly = dogs.some(dog => dog.curFood === dog.recommendedFood)

const dogEatOk = dog => dog.curFood > (dog.recommendedFood * 0.90) && dog.curFood < (dog.recommendedFood * 1.10)

const eatOk = dogs.some(dogEatOk)

console.log(eatOk);
// 6. Log to the console whether there is any dog eating an OKAY amount of food (just true or false)

console.log("dogs that eat ok are:", dogs.filter(dogEatOk));

console.log("owners of dog who eats ok is:", dogs.find(dogEatOk).owners[0]);


// 7. Create an array containing the dogs that are eating an OKAY amount of food (try to reuse the condition used in 6.)


console.log("dogs that eat ok are:", dogs.filter(dogEatOk));

// 8. Create a shallow copy of the dogs array and sort it by recommended food portion in an ascending order
// (keep in mind that the portions are inside the array's objects)

// movementsToBeStarted.sort((a, b) => a - b)



//  const  dogRecommendedFood = dog.weight ** 0.75 * 28

// console.log(dogRecommendedFood.sort(a,b) => a - b)[0]




















