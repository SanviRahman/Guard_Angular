import { Injectable } from '@angular/core';
import { Task } from '../models/task';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

 private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();

  constructor() {
    const stored = localStorage.getItem('tasks');
    this.tasksSubject.next(stored ? JSON.parse(stored) : []);
  }

  private persist(tasks: Task[]) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    this.tasksSubject.next(tasks);
  }

  async getAll(): Promise<Task[]> {
    return this.tasksSubject.value;
  }

  async getById(id: number): Promise<Task | undefined> {
    return this.tasksSubject.value.find(t => t.id === id);
  }

  async create(task: Task): Promise<Task> {
    const newTask: Task = { ...task, id: Date.now() };
    const tasks = [newTask, ...this.tasksSubject.value];
    this.persist(tasks);
    return newTask;
  }

  async update(id: number, patch: Partial<Task>): Promise<Task | undefined> {
    const tasks = this.tasksSubject.value.map(t => (t.id === id ? { ...t, ...patch } : t));
    this.persist(tasks);
    return tasks.find(t => t.id === id);
  }

  async delete(id: number): Promise<void> {
    const tasks = this.tasksSubject.value.filter(t => t.id !== id);
    this.persist(tasks);
  }
}
