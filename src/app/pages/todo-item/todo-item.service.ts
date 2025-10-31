import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable()
export class TodoItemService {
  http = inject(HttpClient);
  baseUrl = 'https://jsonplaceholder.typicode.com/todos';

  getTodoById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }
}
