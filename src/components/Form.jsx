import Cars from "../utils/Cars";

export default function Form(props) {
    const handleSubmit = (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const newCar = props.cars.createCar(formData.get("marque"), formData.get("modele"), parseInt(formData.get("annee")), parseInt(formData.get("prix")) );
        props.setCarList([...props.carList, newCar]);

        console.log(props.carList);
    }

    return (
        <form hidden={props.booleanHide} onSubmit={handleSubmit}>
            <input type="text" name="marque" placeholder="Marque" required />
            <input type="text" name="modele" placeholder="Modèle" required />
            <input type="number" name="annee" placeholder="Année" required />
            <input type="number" name="prix" placeholder="Prix" required />
            <button type="submit">Ajouter une voiture</button>
        </form>
    )
}
