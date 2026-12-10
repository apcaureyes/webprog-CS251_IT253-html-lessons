class Student {
  constructor(name, startYear) {
    this.name = name;
    this.startYear = startYear;
  }

  yearsInCollege() {
    const d = new Date();
    return d.getFullYear() - this.startYear;
  }
}

const me = new Student("Albert", 2024);
document.getElementById("demo3").innerHTML =
  me.name + " has been in college for " + me.yearsInCollege() + " years.";
