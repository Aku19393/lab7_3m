// // ООП: инкапсуляцию, наследование, полиморфизм и абстракцию.
// class Animal {
//   #weight;
//   constructor(type, hasTail, weight, height, sound) {
//     this.type = type;
//     this.hasTail = hasTail;
//     this.#weight = weight;
//     this.height = height;
//     this.sound = sound;
//   }

//   voice() {
//     console.log(`${this.type} прозвучал: ${this.sound}`);
//   }
//   getWeight() {
//     console.log(this.#weight);
//   }
//   feed(food) {
//     console.log(
//       `Вы покормили ${this.type} ${food}. Теперь у животного вес: ${++this.#weight}`
//     );
//   }
// }

// class Dog extends Animal {
//   #weight;
//   constructor(type, hasTail, weight, height, sound, breed) {
//     super(type, hasTail, weight, height, sound);
//     this.#weight = weight;
//     this.breed = breed;
//   }
//   feed(food) {
//     this.#weight++;
//     console.log(
//       `Вы покормили ${this.type} ${food}. Теперь у животного вес: ${this.#weight}`
//     );
//   }
// }

// const cat = new Animal("cat", true, 4, 24, "Meow");
// const dog = new Dog("dog", true, 90, 90, "Wuff", "bulldog");
// cat.getWeight();
// cat.feed("Кошачий корм");
// dog.getWeight();
// dog.feed("Собачий корм");


// Применить все 4 принципа ООП: инкапсуляцию, наследование, полиморфизм и абстракцию.
// Создать класс Cars с параметрами model, color, wheels и fuel.
// Реализовать метод start(), который выводит в консоль сообщение «Машина заведена» и после запуска уменьшает количество топлива.
// Наследоваться от класса Cars и создать ещё три класса (на ваше усмотрение), добавив в каждый по одному дополнительному параметру.
// В итоге создать три объекта классов-наследников (машины) с заданными параметрами.
// Класс-родитель (Абстракция + Инкапсуляция)
// Класс-родитель (Абстракция + Инкапсуляция)
// Абстрактный базовый класс
class Tank {
  #fuel; 
  constructor(model, armor, caliber, fuel) {
    this.model = model;
    this.armor = armor; 
    this.caliber = caliber; 
    this.#fuel = fuel; 
  }
  start() {
    if (this.#fuel > 0) {
      console.log(`${this.model} заведен`);
      this.#fuel--;
    } else {
      console.log(`${this.model} не может завестись, топлива нет`);
    }
  }
  getFuel() {
    console.log(`Топливо ${this.model}: ${this.#fuel}`);
  }
  refuel(amount) {
    this.#fuel += amount;
    console.log(`${this.model} заправлен на ${amount} единиц топлива`);
  }
}
class E100 extends Tank {
  constructor(model, armor, caliber, fuel, enginePower) {
    super(model, armor, caliber, fuel);
    this.enginePower = enginePower; 
  }
  start() {
    super.start();
    if (this.enginePower > 1000) {
      console.log(`${this.model} с мощностью ${this.enginePower}`);
    }
  }
}
class Obiekt260 extends Tank {
  constructor(model, armor, caliber, fuel, ammoCapacity) {
    super(model, armor, caliber, fuel);
    this.ammoCapacity = ammoCapacity;
  }
  start() {
    super.start();
    console.log(`${this.model} готов к бою. Боезапас: ${this.ammoCapacity}`);
  }
}
class AMX50 extends Tank {
  constructor(model, armor, caliber, fuel, mobility) {
    super(model, armor, caliber, fuel);
    this.mobility = mobility; 
  }
  start() {
    super.start();
    console.log(`${this.model} маневренность: ${this.mobility}`);
  }
}
const tank1 = new E100("E100", 200, 150, 5, 1200);
const tank2 = new Obiekt260("Obiekt260", 180, 130, 3, 40);
const tank3 = new AMX50("AMX50", 150, 120, 4, "высокая");

tank1.start();
tank1.getFuel();
tank2.start();
tank2.getFuel();
tank3.start();
tank3.getFuel();
