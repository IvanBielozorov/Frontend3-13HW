// Task 1 = destructarisation

// Task 1
// const user = {
//   hobby: "walking",
//   premium: true,
// };
// user.mood = "happy";
// user.hobby = "skydiving";
// user.premium = false;

// const keys = Object.keys(user);
// for (const key of keys) {
//   console.log(`Key: ${key}, value: ${user[key]}`);
// }
const user = {
  hobby: "walking",
  premium: true,
};
user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;

const keys = Object.keys(user);
for (const key of keys) {
  console.log(`Key: ${key}, value: ${user[key]}`);
}
// Task 2
function countProps(obj) {
  let total = 0;
  for (const key in obj) {
    total += 1;
  }
  return total;
}
console.log(countProps(user));
// Task 3
const employees = {
  John: 12,
  Robert: 5,
  Ivan: 10,
  Jay: 21,
  Vasya: 1,
};
function findBestEmployee(employees) {
  let maxTasks = 0;
  let bestEmployee = "";

  for (const name in employees) {
    if (employees[name] > maxTasks) {
      maxTasks = employees[name];
      bestEmployee = name;
    }
  }

  return bestEmployee;
}
console.log(findBestEmployee(employees));
// Task 4
const salaries = {
  John: 500,
  Anna: 800,
  Petro: 350,
  Oleg: 1200,
};
function countTotalSalary(employees) {
  let total = 0;

  for (const key in employees) {
    total += employees[key];
  }

  return total;
}
console.log(countTotalSalary(salaries));
// Task 5
function getAllPropValues(arr, prop) {
  const result = [];

  for (const item of arr) {
    if (item.hasOwnProperty(prop)) {
      result.push(item[prop]);
    }
  }

  return result;
}

const products = [
  { name: "Apple", price: 30, quantity: 3 },
  { name: "Banana", price: 20, quantity: 5 },
  { name: "Orange", price: 15, quantity: 10 },
];

console.log(getAllPropValues(products, "name"));
console.log(getAllPropValues(products, "price"));
console.log(getAllPropValues(products, "quantity"));
console.log(getAllPropValues(products, "category"));
// Task 6
function calculateTotalPrice(allProducts, productName) {
  for (const product of allProducts) {
    if (product.name === productName) {
      return product.price * product.quantity;
    }
  }
  return 0;
}

// Перевірка
const goods = [
  { name: "Grapes", price: 40, quantity: 5 },
  { name: "Apple", price: 30, quantity: 3 },
  { name: "Banana", price: 20, quantity: 10 },
];

console.log(calculateTotalPrice(goods, "Grapes"));
console.log(calculateTotalPrice(goods, "Banana"));
console.log(calculateTotalPrice(goods, "Apple"));
console.log(calculateTotalPrice(goods, "Orange"));







// Task 2
/*
 * Типів транзацкій всього два.
 * Можна покласти або зняти гроші з рахунку.
 */
const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};

/*
 * Кожна транзакція - це об'єкт з властивостями: id, type і amount
 */
const account = {
  // Поточний баланс рахунку
  balance: 0,

  // Історія транзакцій

  transactions: [],
  /*
   * Метод створює і повертає об'єкт транзакції.
   * Приймає суму і тип транзакції.
   */
  randomId() {
    return Math.floor(Math.random() * 10);
   },
    createTransaction(amount, type) {
      return { id: this.randomId(), type, amount };
  },
  /*
   * Метод відповідає за додавання суми до балансу.
   * Приймає суму танзакції.
   * Викликає createTransaction для створення об'єкта транзакції
   * після чого додає його в історію транзакцій
   */
  deposit(amount) {
    if (amount <= 0) {
      return
    }
    this.balance += amount;
    console.log(this.balance)
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
    this.transactions.push(transaction);
  },

  /*
   * Метод відповідає за зняття суми з балансу.
   * Приймає суму танзакції.
   * Викликає createTransaction для створення об'єкта транзакції
   * після чого додає його в історію транзакцій.
   *
   * Якщо amount більше, ніж поточний баланс, виводь повідомлення
   * про те, що зняття такої суми не можливо, недостатньо коштів.
   */
  withdraw(amount) {
    if (amount > this.balance) {
      return
    }
    this.balance -= amount;
    console.log(this.balance)
    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.transactions.push(transaction);
  },

  /*
   * Метод повертає поточний баланс
   */
  getBalance() {
    return this.balance;
  },
  /*
   * Метод шукає і повертає об'єкт транзакції по id
   */
  getTransactionDetails(id) {
    return this.transactions.find(transaction => transaction.id === id)
  },

  /*

   * Метод повертає кількість коштів
   * певного типу транзакції з усієї історії транзакцій
   */
  getTransactionTotal(type) {
    return this.transactions.filter(transaction => transaction.type === type).reduce((acc, transaction) => acc + transaction.amount, 0);
  },
};
account.deposit(100);
account.withdraw(60);
console.log(account.getBalance());
console.log(account.transactions);
console.log(account.getTransactionDetails(6));
console.log(account.getTransactionTotal("deposit"));
















