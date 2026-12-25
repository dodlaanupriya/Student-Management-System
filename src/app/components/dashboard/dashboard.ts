import { Component } from '@angular/core';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(private studentService: StudentService) {}

  get totalStudents(): number {
    return this.studentService.getAllStudents().length;
  }

}
