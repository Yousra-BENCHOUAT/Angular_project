import { Component, signal, computed } from '@angular/core';
import { ProduitCard } from '../produit-card/produit-card';

@Component({
  selector: 'app-catalogue',
  imports: [ProduitCard],
  templateUrl: './catalogue.html',
})
export class Catalogue {
  produits = signal<{ id: number; nom: string; prix: number }[]>([
    { id: 1, nom: 'Casque audio', prix: 249 },
    { id: 2, nom: 'Souris sans fil', prix: 99 },
    { id: 3, nom: 'Clavier mécanique', prix: 399 },
    { id: 4, nom: 'Tapis de souris', prix: 49 },
  ]);

  total = computed(() => this.produits().reduce((somme, p) => somme + p.prix, 0));

  supprimer(produit: { id: number; nom: string; prix: number }) {
    this.produits.update(liste => liste.filter(p => p.id !== produit.id));
  }
}