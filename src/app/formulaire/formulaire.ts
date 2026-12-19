import { Component, signal, model } from '@angular/core';

@Component({
  selector: 'app-formulaire',
  templateUrl: './formulaire.html',
})
export class Formulaire {
  email = signal('');
  nom = model('');
}
