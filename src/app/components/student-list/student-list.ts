import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';
import { StudentForm } from '../student-form/student-form';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, StudentForm],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchTerm = '';

  selectedStudent: Student | null = null;

  constructor(private studentService: StudentService) {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getAllStudents();
    this.searchStudents();
  }

  saveStudent(student: Student | Omit<Student, 'id'>): void {
    if ('id' in student) {
      this.studentService.updateStudent(student);
    } else {
      this.studentService.addStudent(student);
    }

    this.selectedStudent = null;
    this.loadStudents();
  }

  editStudent(student: Student): void {
    this.selectedStudent = { ...student };
  }

  searchStudents(): void {
    if (this.searchTerm.trim() === '') {
      this.filteredStudents = [...this.students];
    } else {
      const term = this.searchTerm.toLowerCase().trim();

      this.filteredStudents = this.students.filter(student =>
        student.fullName.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term) ||
        student.course.toLowerCase().includes(term)
      );
    }
  }

  deleteStudent(id: number): void {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      this.studentService.deleteStudent(id);
      this.loadStudents();
    }
  }
}
