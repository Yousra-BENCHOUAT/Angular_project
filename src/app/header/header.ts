import { Component, signal, computed } from '@angular/core';
import { UpperCasePipe, DatePipe } from '@angular/common';
import { TitleColorPipePipe } from '../Pipe/title-color-pipe-pipe';

interface Task {
  id: number;
  title: string;
  dueDate: string;
}

@Component({
  selector: 'app-header',
  imports: [UpperCasePipe, DatePipe, TitleColorPipePipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  title = 'TaskFlow';
  canDelete = false;

  tasks = signal<Task[]>([
    { id: 1, title: 'Première tâche', dueDate: '2026-11-14' },
  ]);
  count = computed(() => this.tasks().length);
  private nextId = 2;

  rename() {
    this.title = 'Mes taches';
    this.canDelete = true;
  }

  delete() {
    this.title = 'TaskFlow';
    this.canDelete = false;
  }

  add() {
    const task: Task = {
      id: this.nextId++,
      title: 'Tâche ' + (this.count() + 1),
      dueDate: new Date().toISOString().slice(0, 10),
    };
    this.tasks.update(items => [...items, task]);
  }

  clear() {
    this.tasks.set([]);
  }
}