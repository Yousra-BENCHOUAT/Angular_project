import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.html',
})
export class Courses {
  articles = signal<string[]>([]);
  newTitle = signal('');
  count = computed(() => this.articles().length);

  addArticle() {
    const title = this.newTitle().trim();
    if (!title) return;
    this.articles.update(items => [...items, title]);
    this.newTitle.set('');
  }

  clear() {
    this.articles.set([]);
  }
}