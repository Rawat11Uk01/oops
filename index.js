function Person(name, gender, birthYear) {
  ((this.name = name),
    (this.gender = gender),
    (this.birthYear = birthYear),
    (this.calcAge = function () {
      const age = new Date().getFullYear() - this.birthYear;
      return age;
    }));
}

const firstPerson = new Person("john", "male", "1998");

console.log({ firstPerson }, firstPerson.calcAge());
