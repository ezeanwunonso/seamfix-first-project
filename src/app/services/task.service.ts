import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, map, tap } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>([]);
  public tasks$ = this.tasksSubject.asObservable();

  private realisticTasks = [
    { title: 'Prepare Q1 Budget Report', description: 'Compile financial data from all departments and create comprehensive budget analysis presentation for management review', priority: 'high' as const },
    { title: 'Complete Angular Certification Module 3', description: 'Finish watching video lectures on RxJS operators and complete the practice exercises before the weekend deadline', priority: 'medium' as const },
    { title: 'Schedule Car Service Appointment', description: 'Book maintenance appointment at the dealership for oil change, tire rotation, and general inspection', priority: 'low' as const },
    { title: 'Fix Production Bug - User Login Issue', description: 'Critical bug affecting user authentication on mobile devices. Debug the session timeout logic and deploy hotfix to production', priority: 'high' as const },
    { title: 'Design New Landing Page Mockup', description: 'Create wireframes and high-fidelity mockups for the new product landing page using Figma, including mobile responsive versions', priority: 'medium' as const },
    { title: 'Review Pull Requests from Team', description: 'Review and provide feedback on 5 pending pull requests from the development team, test changes locally before approval', priority: 'medium' as const },
    { title: 'Update Project Documentation', description: 'Update README files and API documentation to reflect recent changes in the codebase and deployment procedures', priority: 'low' as const },
    { title: 'Client Meeting Preparation', description: 'Prepare presentation slides and demo for upcoming client meeting showcasing new features and project timeline', priority: 'high' as const },
    { title: 'Database Performance Optimization', description: 'Analyze slow queries and optimize database indexes to improve application response time and reduce server load', priority: 'high' as const },
    { title: 'Team Training Session Planning', description: 'Organize training materials and schedule sessions for new framework adoption across the development team', priority: 'medium' as const },
    { title: 'Code Refactoring - Auth Module', description: 'Refactor authentication module to improve code maintainability and implement proper error handling patterns', priority: 'medium' as const },
    { title: 'Security Audit Review', description: 'Review security audit findings and implement recommended fixes for identified vulnerabilities in the system', priority: 'high' as const },
    { title: 'Write Unit Tests for New Features', description: 'Create comprehensive unit tests for recently added features to maintain code coverage above 80 percent', priority: 'low' as const },
    { title: 'Monthly Team Retrospective', description: 'Facilitate monthly retrospective meeting to discuss what went well, what needs improvement, and action items', priority: 'low' as const },
    { title: 'Update Dependencies to Latest Versions', description: 'Upgrade project dependencies to latest stable versions and test for breaking changes or compatibility issues', priority: 'low' as const }
  ];

  constructor(private http: HttpClient) {
    this.loadInitialTasks();
  }

  private loadInitialTasks(): void {
    const tasks: Task[] = this.realisticTasks.map((task, index) => ({
      id: index + 1,
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: this.getRandomDate(index),
      createdAt: new Date().toISOString(),
      completed: false
    }));
    this.tasksSubject.next(tasks);
  }

  getTasks(): Observable<Task[]> {
    return this.tasks$;
  }

  getTaskById(id: number): Observable<Task | undefined> {
    return this.tasks$.pipe(
      map(tasks => tasks.find(task => task.id === id))
    );
  }

  addTask(task: Omit<Task, 'id' | 'createdAt'>): void {
    const currentTasks = this.tasksSubject.value;
    const newTask: Task = {
      ...task,
      id: Math.max(...currentTasks.map(t => t.id), 0) + 1,
      createdAt: new Date().toISOString(),
      completed: false
    };
    this.tasksSubject.next([...currentTasks, newTask]);
  }

  toggleTaskCompletion(id: number): void {
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.tasksSubject.next(updatedTasks);
  }

  deleteTask(id: number): void {
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.filter(task => task.id !== id);
    this.tasksSubject.next(updatedTasks);
  }

  private getRandomDate(index: number): string {
    const today = new Date();
    const daysToAdd = (index % 20) + 1;
    const futureDate = new Date(today.getTime() + daysToAdd * 24 * 60 * 60 * 1000);
    return futureDate.toISOString();
  }
}