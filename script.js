let students = [
    //1. Store at least 5 students.
    {
        name:"John",
        marks:75
    },
    {
        name: "funi",
        marks:100
    },
     {
        name:"amy",
        marks:45
    },
    {
        name: "nana",
        marks:68
    }, {
        name:"bobo",
        marks:38
    },
    {
        name: "lwazi",
        marks:55
    }
];

/* 2. Calculate the average mark. 
Average = (Sum of all marks) / (Number of students)
*/

let countStudent = students.length;
let totalMarks = 0;

for (let i = 0; i < countStudent; i++){
    totalMarks = totalMarks + students[i].marks;
}

students.average = totalMarks / countStudent;

console.log(students.average);



