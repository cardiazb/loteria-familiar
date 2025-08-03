import React from "react";

function Numeros({ numeros }) {
return (
    <div className="grid 2xl:grid-cols-10 md:grid-cols-6 sm:grid-cols-2 gap-4 mt-4">
        {numeros.map((numero) => (
            <div
                key={numero}
                className="bg-blue-500 rounded shadow text-white text-xl p-2 font-extrabold text-center
                    sm:text-lg sm:font-bold
                    xs:text-base xs:font-normal"
            >
                {numero}
            </div>
        ))}
    </div>
);
}

export default Numeros;

