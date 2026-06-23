import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../models/todo';
import { TodoService } from '../../services/todo';
import { TodoItemComponent } from '../todo-item/todo-item';
import { TodoFormComponent } from '../todo-form/todo-form';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, TodoItemComponent, TodoFormComponent],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})
export class TodoListComponent {

  constructor(private TodoService: TodoService) {}

  getTodos(): Todo[] {
    return this.TodoService.getTodos();
  }

  getSelectedCount(): number {
    return this.TodoService.getSelectedCount();
  }


  onDelete(id: number) {
    this.TodoService.deleteTodo(id);
  }

  onSelect(id: number) {
    this.TodoService.toggleSelect(id);
  }

  onUpdate(event: {id: number, text: string}) {
    this.TodoService.updateTodo(event.id, event.text);
  }

  deleteSelected() {
    this.TodoService.deleteSelected();
  }
}
