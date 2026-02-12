import CarModel from "../model/CarModel";

export default class Cars {
    carsList = [];

    constructor() {
        this.carsList = [
            new CarModel("BMW", "X5", 2018, 45000),
            new CarModel("Honda", "Civic", 2019, 22000),
            new CarModel("Tesla", "Model 3", 2022, 40000),
            new CarModel("Ford", "Mustang", 2021, 35000),
            new CarModel("Toyota", "Corolla", 2020, 20000),
        ];
    }

    createCar(marque, modele, annee, prix) {
        const car = new CarModel(marque, modele, annee, prix);
        this.carsList.push(car);
        return car;
    }

    deleteCar(index) {
        this.carsList.splice(index, 1);
    }

    getAllCars() {
        return this.carsList;
    }
}