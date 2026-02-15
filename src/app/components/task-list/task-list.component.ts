import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { CapitalizePipe } from '../../pipes/capitalize.pipe';
import { HighlightTaskDirective } from '../../directives/highlight-task.directive';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CapitalizePipe, HighlightTaskDirective],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  showForm = false;
  filterPriority = 'all';
  
  newTask = {
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    dueDate: ''
  };

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
      this.applyFilter();
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  addTask(): void {
    if (this.newTask.title.trim() && this.newTask.description.trim() && this.newTask.dueDate) {
      this.taskService.addTask(this.newTask);
      this.resetForm();
      this.showForm = false;
    }
  }

  resetForm(): void {
    this.newTask = {
      title: '',
      description: '',
      priority: 'medium',
      dueDate: ''
    };
  }

  toggleCompletion(id: number): void {
    this.taskService.toggleTaskCompletion(id);
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id);
    }
  }

  applyFilter(): void {
    if (this.filterPriority === 'all') {
      this.filteredTasks = this.tasks;
    } else {
      this.filteredTasks = this.tasks.filter(task => task.priority === this.filterPriority);
    }
  }

  onFilterChange(): void {
    this.applyFilter();
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority}`;
  }
}