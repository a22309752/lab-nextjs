"use client";

import { useState , useEffect } from "react";

export default function ContadorPage(){

    const [numero, Setnumero] = useState(() => {
        const numeroGuardado = localStorage.getItem("contador")
        return numeroGuardado ? parseInt(numeroGuardado) : 0
    })

    const [historico, Sethistorico] = useState<number[]>([])

    useEffect(() => {
        localStorage.setItem("contador", `${numero}`);
    }, [numero]);


    function incrementa(){
        if(numero<10){ 
            const novoNumero = numero +1;
            Setnumero(novoNumero)
            Sethistorico([...historico,novoNumero])

        }
    }

    function decrementa(){
         if(numero>0){
            const novoNumero = numero -1
            Setnumero(novoNumero)
            Sethistorico([...historico,novoNumero])
        }
    }

    function reset(){
        Setnumero(0)
        Sethistorico([...historico,0])
    }

     let color = ""

     if(numero<=3){
        color = "red"
     }
     else if(numero>3 && numero<=6){
        color = "yellow"
     }
     else{
        color = "green"
     }

    return (

        <main>
            <h1>Contador</h1>
            <p style={{color:color}}>valor: {numero}</p>
            <button onClick={incrementa}>+ Aumentar</button>
            <button onClick={decrementa}>- Diminuir</button>
            <button onClick={reset}>Reset</button>
            <h2>Histórico</h2>

            <ul>
                {historico.map((valor, i) => (
                    <li key={i}>{valor}</li>
                ))}
            </ul>
        </main>
    );
}