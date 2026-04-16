import { Component, inject, Input } from '@angular/core';
import { Task } from "./task/task";
import { TaskNew } from "./task-new/task-new";
import { type NewTaskData } from './task-new/task-new.model';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-taks',
  imports: [Task, TaskNew],
  templateUrl: './taks.html',
  styleUrl: './taks.css',
})
export class TaksComponent {

  isCreatingNewTask = false;

  @Input({required:true})
  name! : string;

  @Input({required:true})
  userId! : string;

  private taskService: TasksService = inject(TasksService);


  get selectedUserTasks() {
    return this.taskService.getUserTasks(this.userId);
  }


  onCreateTask() {
    this.isCreatingNewTask = true;
  }

  onCloseAddTask() {
    this.isCreatingNewTask = false;
  }

}
