
class Wizard {
  #health;
  #mana;

  constructor(name, startingHealth, startingMana) {
    this.name = name;
    this.maxHealth = startingHealth;
    this.maxMana = startingMana;
    this.#health = startingHealth;
    this.#mana = startingMana;
  }

  isAlive() {
    return this.#health > 0;
  }

  getStatus() {
    return {
      name: this.name,
      health: this.#health,
      mana: this.#mana
    };
  }

  receiveDamage(amount) {
    if (amount <= 0) {
      return;
    }
    this.#health = this.#health - amount;
    if (this.#health < 0) {
      this.#health = 0;
    }
  }

  spendMana(cost) {
    if (cost <= 0) {
      return false;
    }
    if (this.#mana < cost) {
      return false;
    }
    this.#mana = this.#mana - cost;
    return true;
  }

  castSpell(opponent) {
    console.log("Generic wizard spell.");
  }
}

class FireWizard extends Wizard {
  castSpell(opponent) {
    if (this.isAlive() === false) {
      console.log(this.name + " cannot act.");
      return;
    }
    var manaCost = 20;
    var damage = 25;
    var paid = this.spendMana(manaCost);
    if (paid === false) {
      console.log(this.name + " does not have enough mana.");
      return;
    }
    opponent.receiveDamage(damage);
    console.log(this.name + " casts a fire spell on " + opponent.name + " and deals " + damage + " damage.");
  }
}

class IceWizard extends Wizard {
  castSpell(opponent) {
    if (this.isAlive() === false) {
      console.log(this.name + " cannot act.");
      return;
    }
    var manaCost = 15;
    var damage = 18;
    var extraDamage = 4;
    var paid = this.spendMana(manaCost);
    if (paid === false) {
      console.log(this.name + " does not have enough mana.");
      return;
    }
    opponent.receiveDamage(damage);
    opponent.receiveDamage(extraDamage);
    console.log(this.name + " casts an ice spell on " + opponent.name + " and deals " + (damage + extraDamage) + " damage.");
  }
}

class Duel {
  constructor(wizardA, wizardB) {
    this.wizardA = wizardA;
    this.wizardB = wizardB;
    this.roundNumber = 1;
  }

  printRoundStatus() {
    var statusA = this.wizardA.getStatus();
    var statusB = this.wizardB.getStatus();
    console.log("Status of " + statusA.name + ": health=" + statusA.health + ", mana=" + statusA.mana);
    console.log("Status of " + statusB.name + ": health=" + statusB.health + ", mana=" + statusB.mana);
  }

  run() {
    console.log("Duel begins!");
    this.printRoundStatus();
    while (this.wizardA.isAlive() && this.wizardB.isAlive()) {
      console.log("Round " + this.roundNumber);
      this.wizardA.castSpell(this.wizardB);
      if (this.wizardB.isAlive() === false) {
        break;
      }
      this.wizardB.castSpell(this.wizardA);
      this.printRoundStatus();
      this.roundNumber = this.roundNumber + 1;
    }
    if (this.wizardA.isAlive()) {
      console.log("Winner: " + this.wizardA.name);
    } else {
      console.log("Winner: " + this.wizardB.name);
    }
  }
}

var wizard1 = new FireWizard("Aiden", 100, 80);
var wizard2 = new IceWizard("Luna", 100, 80);
var duel = new Duel(wizard1, wizard2);
duel.run();
