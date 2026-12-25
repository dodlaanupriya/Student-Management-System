
import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { FormsModule, NgForm } from '@angular/forms';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  imports: [FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnChanges {

  @Input() studentToEdit: Student | null = null;

  @Output() studentSaved =
    new EventEmitter<Student | Omit<Student, 'id'>>();

  fullName = '';
  email = '';
  course = '';
  age: number | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['studentToEdit'] && this.studentToEdit) {
      this.fullName = this.studentToEdit.fullName;
      this.email = this.studentToEdit.email;
      this.course = this.studentToEdit.course;
      this.age = this.studentToEdit.age;
    }
  }

  onSubmit(form: NgForm): void {

    if (form.invalid || this.age === null) {
      return;
    }

    if (this.studentToEdit) {

      this.studentSaved.emit({
        id: this.studentToEdit.id,
        fullName: this.fullName,
        email: this.email,
        course: this.course,
        age: this.age
      });

    } else {

      this.studentSaved.emit({
        fullName: this.fullName,
        email: this.email,
        course: this.course,
        age: this.age
      });

    }

    this.resetForm(form);
  }

  resetForm(form: NgForm): void {
    this.fullName = '';
    this.email = '';
    this.course = '';
    this.age = null;
    this.studentToEdit = null;

    form.resetForm();
  }
}
