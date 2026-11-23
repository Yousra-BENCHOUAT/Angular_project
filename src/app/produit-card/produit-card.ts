import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-produit-card',
  templateUrl: './produit-card.html',
})
export class ProduitCard {
  produit = input.required<{ id: number; nom: string; prix: number }>();
  supprime = output<{ id: number; nom: string; prix: number }>();

  supprimerDuPanier() {
    this.supprime.emit(this.produit());
  }
}