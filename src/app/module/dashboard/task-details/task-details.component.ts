import { Component } from '@angular/core';
import { FormBuilder,FormGroup } from '@angular/forms';
import { TaskService } from 'src/app/core/services/task.service';
import { ActivatedRoute,Router } from '@angular/router';

@Component({
  selector: 'app-task-details',
  templateUrl: './task-details.component.html',
  styleUrls: ['./task-details.component.css']
})
export class TaskDetailsComponent {
  id!: number;
  form!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
    private fb: FormBuilder,
    private router: Router
  ) { }

  async ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    const task = await this.taskService.getById(this.id);
    this.form = this.fb.group({
      title: [task?.title || ''],
      description: [task?.description || ''],
      completed: [task?.completed || false]
    });
  }

  async save() {
    await this.taskService.update(this.id, this.form.value);
    this.router.navigate(['/dashboard/tasks']);
  }
}
