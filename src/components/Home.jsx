import {useState, useEffect} from "react";
import Numeros from "./Numeros";

function Home() {
    const array_inicial = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,
    16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,
    33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,
    50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,
    71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90];
    
    useEffect(() => {
        setNumeros(array_inicial);
    }, []);

    const [numeros, setNumeros] = useState([]);
    const [numeroSeleccionado, setNumeroSeleccionado] = useState(null);
    const [numerosSeleccionados, setNumerosSeleccionados] = useState([]);

    const handleReset = () => {
        setNumeros(array_inicial);
        setNumeroSeleccionado(null);
        setNumerosSeleccionados([]);
    };

    const handleAlertReset = () => {
        if (window.confirm("¿Estás seguro de que quieres reiniciar el juego?")) {
            handleReset();
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            if (numeros.length > 0) {
                const numero = numeros[Math.floor(Math.random() * numeros.length)];
                setNumeroSeleccionado(numero);
                setNumeros(numeros.filter(n => n !== numero));
                setNumerosSeleccionados([...numerosSeleccionados, numero]);
            } else {
                alert("No hay más números disponibles");
            }
        } else if (event.key === "Escape") {
            handleAlertReset();
        }
    };

return (
    <div className="container mx-auto p-4 bg-amber-500">
            <div className="bg-gray-100 p-4 rounded shadow text-center" onKeyDown={handleKeyDown} tabIndex="0">
                    <h1 className="text-2xl font-bold mb-4">Loteria Familiar <span className="text-sm text-gray-600">- los Díaz-Peñaloza</span></h1>
                    <button 
                            className="bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-600"
                            onClick={() => {
                            if (numeros.length > 0) {
                                    const numero = numeros[Math.floor(Math.random() * numeros.length)];
                                    setNumeroSeleccionado(numero);
                                    setNumeros(numeros.filter(n => n !== numero));
                                    setNumerosSeleccionados([...numerosSeleccionados, numero]);
                            }
                            else {
                                    alert("No hay más números disponibles");
                            }
                            }}
                    >
                            Sacar Número
                    </button>
                    <button 
                            className="bg-red-500 text-white px-4 py-2 rounded shadow hover:bg-red-600 ml-4"
                            onClick={handleAlertReset}
                    >
                            Reiniciar
                    </button>
            </div>
            
        <div className="grid grid-cols-3 gap-4 mt-4 min-w-full">
            <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-bold mb-2">Números Restantes</h2>
                <Numeros numeros={numeros} />
            </div>
            <div className="bg-white p-4 rounded shadow flex flex-col ">
                <h2 className="text-lg font-bold mb-2">Número Seleccionado</h2>
                <div className="flex items-center justify-center bg-gray-200 text-red-700 rounded shadow w-full h-64">
                    <span className="text-red-700 text-[8rem] font-extrabold leading-none">
                        {numeroSeleccionado}
                    </span>
                </div>
            </div>
            <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-bold mb-2">Números Seleccionados</h2>
                <Numeros numeros={numerosSeleccionados} />
            </div>
        </div>
        {/* Footer */}
        <footer className="bg-gray-200 p-4 mt-4 text-center">
            <p className="text-sm text-gray-600">Loteria Familiar - Hecha por el Pa y Titín un Domingo por la tarde cuando estábamos aburridos....</p>
        </footer>
    </div>
);
}

export default Home;
