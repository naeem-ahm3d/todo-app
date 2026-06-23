import { Injectable } from '@angular/core';
import { Todo } from '../models/todo';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [];
  private nextId = 1;

  getTodos(): Todo[] {
    return this.todos;
  }

  addTodo(text: string): void {
    this.todos.push({
      id: this.nextId++,
      text: text,
      done: false,
      createdAt: new Date(),
      selected: false,
      isEditing: false
    });
  }


  deleteTodo(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  // Naya — select/unselect karo
   toggleSelect(id: number): void{
    const todo = this.todos.find(t => t.id ===id );
    if  (todo) todo.selected = !todo.selected;
  }

  // Naya — selected sab delete karo
  deleteSelected(): void {
    this.todos = this.todos.filter(t => !t.selected);
  }

  // Naya — selected kitne hain
  getSelectedCount(): number {
    return this.todos.filter(t => t.selected).length;
  }

  // Naya — todo edit karo
  updateTodo(id: number, newText: string): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.text = newText;
      todo.isEditing = false;
    }
  }
}
