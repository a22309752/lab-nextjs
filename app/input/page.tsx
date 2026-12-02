"use client";

import { useState } from "react";

export default function InputPage() {
    const [texto, setTexto] = useState("");
    return (
        <div>
            <h1>Input</h1>
            <input type="text" placeholder="Escreve alguma coisa..." value={texto} onChange={(event) => setTexto(event.target.value)}/>
            <p>Texto digitado: {texto}</p>
        </div>
    );
}