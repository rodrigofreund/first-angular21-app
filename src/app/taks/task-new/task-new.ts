import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type NewTaskData } from './task-new.model';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task-new',
  imports: [ FormsModule ],
  templateUrl: './task-new.html',
  styleUrl: './task-new.css',
})
export class TaskNew {

  @Input({required:true}) userId! : string;

  @Output() close = new EventEmitter<void>();
  
  private taskService = inject(TasksService);

  enteredTitle = signal('');
  enteredSummary = signal('');
  enteredDueDate = signal('');

  onCancel() {
    console.log('Cancelling task creation...');
    this.close.emit();
  }

  onSubmit() {
    console.log('Submitting new task...');
    console.log('Title:', this.enteredTitle());
    console.log('Summary:', this.enteredSummary());
    console.log('Due Date:', this.enteredDueDate());
    this.taskService.addTask({
      title: this.enteredTitle(),
      summary: this.enteredSummary(),
      dueDate: this.enteredDueDate()
    }, this.userId);
    this.close.emit();
  }
}
