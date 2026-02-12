import DeleteCar from "./deleteCar";

export default function CarCard(props) {
    const { car, index } = props;
    return (
        <div key={index} className="card">
            <h3>{car.marque} - {car.modele}</h3>
            <p>Année: {car.annee}</p>
            <p>Prix: ${car.prix}</p>
            <DeleteCar car={car} index={index} carList={props.carList} setCarList={props.setCarList} />
        </div>
    )
}