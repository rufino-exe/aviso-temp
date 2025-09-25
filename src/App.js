import React, { useState, useEffect } from 'react';
import './App.css';

function AvisoTemporizado() {
    const [visivel, setVisivel] = useState(true);
    
    useEffect(() => {
        // Configura um temporizador para ocultar a mensagem após 3 segundos
        const idTimeout = setTimeout(() => {
            setVisivel(false);
        }, 3000);
        
        // Função de limpeza para cancelar o temporizador
        return () => {
            clearTimeout(idTimeout);
        };
    }, []); // Array de dependências vazio: executa apenas na montagem
    
    return (
        <div>
            {visivel && <h2>Bem-vindo!</h2>}
        </div>
    );
}

export default AvisoTemporizado;