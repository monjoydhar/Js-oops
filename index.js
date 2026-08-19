class student {
 constructor(name , score){
    this.name= name;
    this.score= score;
 }
 getGrade(){
    if(this.score>= 80) return  "A";
   else if(this.score>= 60) return  "B";
   else return "F";

 }
}

class HonorsStudent extends student{
    constructor(name , score, scholarships){
        super( name, score);
        this.scholarships = scholarships;
    }
    showScholarships(){
        return `${this.name} receives a $${this.scholarships} scholarship.`;
    }
}

let student1 = new student ("Monjoy" , 75);
let student2 = new student ("Riduan" , 55);
let honor1 = new HonorsStudent ( "Abid" , 95 , 1000)

console.log(student1.getGrade());
console.log(student2.getGrade());
console.log(honor1.showScholarships());
console.log(honor1.getGrade());