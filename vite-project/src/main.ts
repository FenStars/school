import './style.css'
import { getAllStudents } from './request/students-api';
import { type Student } from './types/student.type';

const studentslist = document.getElementById("students-list") as HTMLDivElement;
studentslist.innerHTML = "Her kommer det studenter!";

async function getStudents() {
  const students: Student[] = await getAllStudents();

  showAllStudents(students);

}

function showAllStudents(students: Student[]) {
    students.forEach((student) => {
      const studentInfo = document.createElement("div");
      studentInfo.innerHTML = `
      <h2>${student.name}</h2>
      <h3>${student.age}</h3>`;


      studentInfo.classList.add("studentinfo-container")
      studentslist.append(studentInfo);
    });
}

getStudents(); //* Har enda ikke kobla opp mot db.json (aka databasen) *//