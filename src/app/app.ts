import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { AboutPage } from './about-page/about-page';
import { Header } from './header/header';
import { Courses } from './courses/courses';
import { Catalogue } from './catalogue/catalogue';
import { Formulaire } from './formulaire/formulaire';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HomePage, AboutPage, Header, Courses, Catalogue, Formulaire],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('test-angular');
}
