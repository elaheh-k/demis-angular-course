import { Component, inject, Inject, OnInit, signal } from '@angular/core';
import { Todo } from '../../types/todo.interface';
import { TodoItemService } from './todo-item.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.html',
  providers: [TodoItemService],
})
export class TodoItemComponent implements OnInit {
  route = inject(ActivatedRoute);
  todoItem = signal<Todo>({});
  constructor(private toDoItemService: TodoItemService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.toDoItemService.getTodoById(id).subscribe((data) => {
      this.todoItem.set(data);
    });
  }
}
