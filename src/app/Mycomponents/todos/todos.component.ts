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

  todos: any[] = [];

  newTodo: string = '';

  addTodo(): void {

    if (this.newTodo.trim() === '') {
      return;
    }

    this.todos.push({
      title: this.newTodo,
      completed: false
    });

    this.newTodo = '';
  }

  deleteTodo(index: number): void {
    this.todos.splice(index, 1);
  }

  toggleTodo(todo: any): void {
    todo.completed = !todo.completed;
  }
  editTodo(todo: any): void {
  const updatedTitle = prompt('Edit your todo:', todo.title);

  if (updatedTitle !== null && updatedTitle.trim() !== '') {
    todo.title = updatedTitle.trim();
  }



}


}
