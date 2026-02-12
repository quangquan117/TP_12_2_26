export default class CarModel {
    constructor(marque, modele, annee, prix) {
        this.marque = marque;
        this.modele = modele;
        this.annee = annee;
        this.prix = prix;
    }
    
    getDescription() {
        return `${this.marque} ${this.modele} (${this.annee}) - Prix: ${this.prix}€`;
    }

    // peut-etre les get mais pas sur

    setMarque(marque) { this.marque = marque; }
    setModele(modele) { this.modele = modele; }
    setAnnee(annee) { this.annee = annee; }
    setPrix(prix) { this.prix = prix; }

}