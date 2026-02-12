export function sortCarList({ cars, boolean }) {
    if (boolean) {
        return cars.sort((a, b) => a.prix - b.prix);
    }else {
        return cars.sort((a, b) => b.prix - a.prix);
    }
}