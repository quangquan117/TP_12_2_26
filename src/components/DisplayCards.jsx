import CarCard from "./CarCard.jsx";

export default function DisplayCards(props) {
    return (
        <div className="card-container">
            {props.cars.map((car, index) => (
                <CarCard key={index} car={car} />
            ))}
        </div>
    );
}