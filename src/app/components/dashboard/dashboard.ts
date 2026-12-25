

import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  totalStudents = 0;

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        if (this.router.url === '/') {
          this.loadStudentCount();
        }
      });

    this.loadStudentCount();
  }

  loadStudentCount(): void {
    this.studentService.getAllStudents().subscribe({
      next: (students) => {
        this.totalStudents = students.length;
      },
      error: (error) => {
        console.error('Error loading dashboard:', error);
      }
    });
  }
}



