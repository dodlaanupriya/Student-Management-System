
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

  // Load all students from backend
  loadStudents(): void {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students = data;
        this.searchStudents();
      },
      error: (error) => {
        console.error('Error fetching students:', error);
      }
    });
  }

  // Add or update student
  saveStudent(student: Student | Omit<Student, 'id'>): void {

    if ('id' in student) {

      this.studentService.updateStudent(student).subscribe({
        next: () => {
          this.selectedStudent = null;
          this.loadStudents();
        },
        error: (error) => {
          console.error('Error updating student:', error);
        }
      });

    } else {

      this.studentService.addStudent(student).subscribe({
        next: () => {
          this.selectedStudent = null;
          this.loadStudents();
        },
        error: (error) => {
          console.error('Error adding student:', error);
        }
      });

    }
  }

  // Edit student
  editStudent(student: Student): void {
    this.selectedStudent = { ...student };
  }

  // Search students
  searchStudents(): void {
    const term = this.searchTerm.toLowerCase().trim();

    if (term === '') {
      this.filteredStudents = [...this.students];
    } else {
      this.filteredStudents = this.students.filter(student =>
        student.fullName.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term) ||
        student.course.toLowerCase().includes(term)
      );
    }
  }

  // Delete student
  deleteStudent(id: number): void {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.loadStudents();
        },
        error: (error) => {
          console.error('Error deleting student:', error);
        }
      });
    }
  }
}

