//distructing array
const colors=["Red","Blue","Orange"]
const [red,blue,orange]=colors;
console.log(red,blue);

const items=[10,20,30]
// const newitems=items; //Spread Operator
const newitems=[...items]
newitems.pop();
console.log(items);
console.log(newitems);

const person = {name:"ABC",age:"25"};
const newperson={...person,age:23}
newperson.name="Edris"
console.log(person);
console.log(newperson);



