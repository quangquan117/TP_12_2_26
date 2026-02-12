import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cars from './utils/Cars'
import DisplayCards from './components/DisplayCards.jsx';
import { sortCarList } from './utils/SortCar.js';
import Form from './components/Form.jsx'

function App() {
    const cars = new Cars();
    const [boolean, setBoolean] = useState(false);
    const [booleanHide, setBooleanHide] = useState(true);
    const [carList, setCarList] = useState(cars.getAllCars());

return (
    <div className="App">
        <h1>Liste des voitures</h1>
        <button onClick={() => setBoolean(!boolean)}>{boolean ? "Trier par prix croissant" : "Trier par prix décroissant"}</button>
        <button onClick={() => setBooleanHide(!booleanHide)}>{booleanHide ? "Form" : "Masquer le formulaire"}</button>
        <Form booleanHide={booleanHide} cars={cars} setCarList={setCarList} carList={carList}></Form>
        <DisplayCards cars={sortCarList({ cars: carList, boolean: boolean })} />
    </div>
)

}
export default App
