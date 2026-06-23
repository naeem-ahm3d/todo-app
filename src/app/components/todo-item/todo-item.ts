import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../models/todo';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css'
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Output() delete = new EventEmitter<number>();
  @Output() select = new EventEmitter<number>();
  @Output() update = new EventEmitter<{id: number, text: string}>();

  editText = '';

  

  onDelete() {
    this.delete.emit(this.todo.id);
  }

  onSelect() {
    this.select.emit(this.todo.id);
  }

  startEdit() {
    this.todo.isEditing = true;
    this.editText = this.todo.text;
  }

  saveEdit() {
    if (this.editText.trim()) {
      this.update.emit({id: this.todo.id, text: this.editText});
    }
  }

  cancelEdit() {
    this.todo.isEditing = false;
    this.editText = '';
  }
}
