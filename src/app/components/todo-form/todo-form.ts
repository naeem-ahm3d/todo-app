import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css'
})
export class TodoFormComponent {
  newTodo = '';

  constructor(private TodoService: TodoService) {}

  addTodo() {
    if (this.newTodo.trim()) {
      this.TodoService.addTodo(this.newTodo);
      this.newTodo = '';
    }
  }
}
