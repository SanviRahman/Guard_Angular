import { Component } from '@angular/core';
import { Task } from 'src/app/core/models/task';
import { TaskService } from 'src/app/core/services/task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {
  tasks: Task[] = [];
  newTitle = '';

  constructor(private taskService: TaskService) { }

  async ngOnInit() {
    this.tasks = await this.taskService.getAll();
    this.taskService.tasks$.subscribe(t => (this.tasks = t));
  }

  async add() {
    if (!this.newTitle.trim()) return;
    await this.taskService.create({ title: this.newTitle, completed: false });
    this.newTitle = '';
  }

  async toggle(t: Task) {
    await this.taskService.update(t.id as number, { completed: !t.completed });
  }

  async remove(id?: number) {
    if (!id) return;
    await  this.taskService.delete(id);
  }
}
