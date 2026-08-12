/* const me = {
    name: "Lufuno",
    age: 30,
    hobbies: ["Coding", "Reading", "Playing Soccer", "Watching Movies"],
    location: "South Africa"
};


function introduction(person){

    const { name, age, hobbies, location } = person;

    console.log(`Hi my name is ${name}.`);
    console.log(`I am ${age} years old and  I live in ${location}.`);
    console.log(`My hobbies are as follows`);

    for(let x = 0; x < person.hobbies.length; x++){
        console.log(`${person.hobbies[x]},`);
    }
}

introduction(me); */




/* Final Challenge (Uses Everything)

Create a small Student Management Program.
Requirements:
* Create an array of 5 student objects.
* Each object should have:
    * name
    * age
    * marks
* Loop through all students.
* If marks are 50 or above print "Passed", otherwise "Failed".
* Use a function to calculate the average marks.
* Use object destructuring when accessing each student's properties.
* Use template literals when printing.
* Use the spread operator to add another student to the array.
 */

const students = [
    {
        name: "Funi",
        age: 33,
        marks: 98,
    },
    {
        name: "Paul",
        age: 28,
        marks: 55,
    },
    {
        name: "Sizwe",
        age: 20,
        marks: 48,
    },
    {
        name: "Zwane",
        age: 31,
        marks: 65,
    },
    {
        name: "Tumi",
        age: 38,
        marks: 89,
    },
];

for (const student of students) {
    const { name, age, marks } = student;
    const status = marks >= 50 ? "Passed" : "Failed";
    console.log(`${name} (age ${age}) has ${status}`);
}

const calculateAverage = (studentList) => {
    if (studentList.length === 0) {
        return 0;
    }

    let totalMarks = 0;

    for (const { marks } of studentList) {
        totalMarks += marks;
    }

    return totalMarks / studentList.length;
};

console.log(`The class average is ${calculateAverage(students).toFixed(2)}`);

const anotherStudent = {
    name: "Angel",
    age: 21,
    marks: 85,
};

const updatedStudents = [...students, anotherStudent];
console.log("Updated student list:", updatedStudents);