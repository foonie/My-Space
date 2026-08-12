# JavaScript Learning Guide: Student Array & Average Calculation

## Overview
This guide explains the code in `script.js` which creates an array of students and calculates their average marks.

---

## Step 1: Create an Array of Students

### What is an Array?
An array is like a list that holds multiple items. Think of it as a container with numbered slots.

### What is an Object?
An object is a container that groups related data together using `name: value` pairs.

### Code Breakdown

```javascript
let students = [
    {
        name:"John",
        marks:75
    },
    {
        name: "funi",
        marks:100
    }
    // ... more students
];
```

**Symbols Explained:**
- `let students =` — Create a variable named `students`
- `[` and `]` — Square brackets mean this is an **array**
- `{` and `}` — Curly braces mean each item is an **object**
- `name:` and `marks:` — These are properties of the object
- `,` — Comma separates items in the array

**Result:** We now have 6 students stored in an array.

---

## Step 2: Calculate the Average Mark

### The Formula
```
Average = (Sum of all marks) / (Number of students)
```

**Example:**
- Total marks: 75 + 100 + 45 + 68 + 38 + 55 = 381
- Number of students: 6
- Average: 381 / 6 = 63.5

### Code Breakdown

#### Step 2a: Count the Students
```javascript
let countStudent = students.length;
```
- `students.length` — Returns how many items are in the array
- Result: `countStudent = 6`

#### Step 2b: Create a Total Variable
```javascript
let totalMarks = 0;
```
- Start with 0 because we haven't added any marks yet

#### Step 2c: The FOR LOOP - Understanding Loops

A **for loop** repeats code multiple times automatically.

```javascript
for (let i = 0; i < countStudent; i++)
```

Breaking this down:

| Part | Meaning |
|------|---------|
| `let i = 0` | Start with i = 0 (first student is at position 0) |
| `i < countStudent` | Keep looping while i is less than 6 |
| `i++` | Add 1 to i after each loop (i becomes 1, then 2, then 3, etc.) |

**How the loop runs:**
```
Loop 1: i = 0 → Get students[0].marks = 75 → totalMarks = 0 + 75 = 75
Loop 2: i = 1 → Get students[1].marks = 100 → totalMarks = 75 + 100 = 175
Loop 3: i = 2 → Get students[2].marks = 45 → totalMarks = 175 + 45 = 220
Loop 4: i = 3 → Get students[3].marks = 68 → totalMarks = 220 + 68 = 288
Loop 5: i = 4 → Get students[4].marks = 38 → totalMarks = 288 + 38 = 326
Loop 6: i = 5 → Get students[5].marks = 55 → totalMarks = 326 + 55 = 381
```

#### Step 2d: Calculate the Average
```javascript
students.average = totalMarks / countStudent;
```
- Divide total marks by number of students
- `381 / 6 = 63.5`
- Store it as a property of the students array

#### Step 2e: Display the Result
```javascript
console.log(students.average);
```
- Print the result to the browser console
- **To view:** Press `F12` → Click the "Console" tab → You'll see `63.5`

---

## Key Concepts to Remember

### Array (List)
```javascript
let fruits = ["apple", "banana", "orange"];
// Access: fruits[0] = "apple"
// Access: fruits[1] = "banana"
```

### Object (Container of Data)
```javascript
let person = {
    name: "John",
    age: 30,
    city: "New York"
};
// Access: person.name = "John"
// Access: person.age = 30
```

### Accessing Array Items
```javascript
students[0]        // First student object
students[0].name   // First student's name
students[0].marks  // First student's marks
```

### For Loop Pattern
```javascript
for (let i = 0; i < array.length; i++) {
    // Do something with array[i]
}
```

---

## Practice Exercises

1. **Access individual students:**
   - What is `students[2].name`?
   - What is `students[5].marks`?

2. **Modify the data:**
   - Change John's marks from 75 to 85
   - Add a new student to the array

3. **Create your own:**
   - Make an array of 3 products with price and quantity
   - Calculate the total value (price × quantity for each, then sum)

---

## Common Mistakes to Avoid

❌ **Wrong:** `let students [] = {...}`
✅ **Right:** `let students = [{...}]`

❌ **Wrong:** `students[0]` when array is empty (will be undefined)
✅ **Right:** Make sure the array has items before accessing

❌ **Wrong:** `for (let i = 0; i = 5; i++)` (assignment instead of comparison)
✅ **Right:** `for (let i = 0; i < 5; i++)`

---

## Reference Summary

| Term | Symbol | Example |
|------|--------|---------|
| Array | `[ ]` | `[1, 2, 3]` |
| Object | `{ }` | `{name: "John"}` |
| Property | `:` | `name: "John"` |
| Array Item | `[index]` | `students[0]` |
| Array Length | `.length` | `students.length` |
| Loop | `for` | `for (let i=0; i<5; i++)` |
