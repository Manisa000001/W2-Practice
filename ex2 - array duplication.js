// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data strucure and the functions to manage those new properties
const STUDENTS_DATA = [
  { firstName: "An", lastName:"Pham", batch:"B1", age: 20},
  { firstName: "Bình", lastName:"Cao", batch:"B2",age: 22 },
  { firstName: "Cẩm",lastName:"Bodia" ,batch:"B3",age: 21 },
  { firstName: "An",lastName:"lovi",batch:"B4" ,age: 19 }, // Duplicate first name !
];

/**
 * Update 1 student age, given his/her first name
 * @param {string} firstName - the student first name
 * @param {number} newAge  - the student new age
 * @param {string} lastName
 * @param {string} batch
 */
function updateStudentAge(firstName, lastName,batch,newAge) {
  let student = STUDENTS_DATA.find((s) => s.firstName === firstName && s.lastName===lastName && s.batch===batch);
  if (student) {
    student.age = newAge;
  }
}

// 1 - Update An age to 30
updateStudentAge("An","Pham","B1", 30);
updateStudentAge("Bình","Cao","B1", 22);
updateStudentAge("Cẩm","Bodia","B1", 21);
updateStudentAge("An","Lovi","B1",19 );


// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA));
