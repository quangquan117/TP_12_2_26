export default function DeleteCar(props) {
    const { car, index } = props;

    const handleDeleteCar = () => {
        const updatedCarList = [...props.carList];
        updatedCarList.splice(index, 1);
        props.setCarList(updatedCarList);
    };

    return (
        <button onClick={handleDeleteCar}>Supprimer</button>
    )
}