import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.css'
})
export class TodosComponent {

  todos: string[] = [];

  newTodo: string = '';

  addTodo(): void {

    if (this.newTodo.trim() === '') {
      return;
    }

    this.todos.push(this.newTodo.trim());

    this.newTodo = '';
  }

  deleteTodo(index: number): void {
    this.todos.splice(index, 1);
  }
}
