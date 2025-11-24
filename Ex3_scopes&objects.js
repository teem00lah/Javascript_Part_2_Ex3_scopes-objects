
let globalCount = 0;


function demonstrateLocalScope() {
    let localCount = 10;
    console.log("Local Count:", localCount);
    console.log("Global Count:", globalCount);
}


function modifyCounts() {
        globalCount += 1; 
        let localCount = 6; 
    localCount += 2;

    console.log("Modified Global Count:", globalCount);
    console.log("Modified Local Count:", localCount);
}


function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
    this.introduce = function() {
        return "Hello, my name is " + this.name + ". I am "+ this.age + " and I study " + this.course + ".";
    };
}

let student1 = new Student("Patrick", 21, "History");
let student2 = new Student("Thobekani", 23, "Physics");
let student3 = new Student("Moolande", 20, "Literature");
let student4 = new Student("Tracy", 23, "Biology");
let student5 = new Student("Chezre", 19, "Computer Science");
let student6 = new Student("Vuyo", 20, "Mathematics");
let student7 = new Student("Wonga", 22, "Chemistry");

console.log(student1.introduce());
console.log(student2.introduce());
console.log(student3.introduce()); 
console.log(student4.introduce());
console.log(student5.introduce());
console.log(student6.introduce());
console.log(student7.introduce());

const university = {
    name: " University of Technical Skills",
    location: "Gauteng",
    subjects : ["Mathematics", "Physics", "Computer Science", "Biology", "Chemistry", "Literature", "History"],
    principal: {
        name: "Dr. Ashwill",
        age: 67,
    }
};

console.log("University Name:", university.name);
console.log("Location:", university.location);
console.log("Principal Name:", university.principal.name);
console.log("Principal Age:", university.principal.age);

demonstrateLocalScope();
modifyCounts();
    




