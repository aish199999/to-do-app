import { Component } from '@angular/core';
import { TodolistComponent } from './todolist/todolist';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [TodolistComponent, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected title = 'to-do-app';
}
