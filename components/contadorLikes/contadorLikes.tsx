
"use client";

import { useState, useEffect } from "react";

interface ContadorPersonalizadoProps {
    title: string;
}

export default function ContadorPersonalizado({title}: ContadorPersonalizadoProps) {

    const [likes, setLikes] = useState(() => {
        const likesGuardados = localStorage.getItem(title);
        return likesGuardados ? parseInt(likesGuardados) : 0;
    });

    useEffect(() => {
        localStorage.setItem(title, `${likes}`);
    }, [likes, title]);

    return (
        <button onClick={() => setLikes(likes + 1)}>
            ❤️ {likes}
        </button>
    );
}
