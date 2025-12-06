import { Component } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-todolist',
  imports: [CommonModule, FormsModule],
  templateUrl: './todolist.html',
  styleUrls: ['./todolist.css'],
})
export class TodolistComponent {
  taskArray = [{ taskName: 'Task1', isCompleted: false }];

  onSubmit(form: NgForm) {
    console.log(form.value);
    this.taskArray.push({
      taskName: form.controls['task'].value,
      isCompleted: false,
    });
    form.reset();
  }
  

  onDelete(index: number) {
    this.taskArray.splice(index, 1);
  }

  onCheck(index: number) {
    this.taskArray[index].isCompleted = !this.taskArray[index].isCompleted;
  }
}
