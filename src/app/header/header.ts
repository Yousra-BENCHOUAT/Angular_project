import { Component } from '@angular/core';
import { UpperCasePipe , DatePipe } from '@angular/common';
import { TitleColorPipePipe } from '../Pipe/title-color-pipe-pipe';


@Component({
  selector: 'app-header',
  imports: [UpperCasePipe , DatePipe, TitleColorPipePipe],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  title = 'TaskFlow';
  canDelete = false;
  tasks: { id: number; title: string ; dueDate :  string}[] = [ { id: 1, title: 'Première tâche', dueDate: '2026-11-14' }];


  rename() {
    this.title = 'Mes taches';
    this.canDelete = true;
  }

  delete() {
    this.title = 'TaskFlow';
    this.canDelete = false;
  }

}