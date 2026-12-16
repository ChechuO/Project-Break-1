const projectRoot = new URL('../../', import.meta.url);
const projectLink = (path = '') => new URL(path, projectRoot).href;
//se calcula el enlace a partir de el modulo

export const generarHeader = () => {
    return `
            <div class="header">
                <nav class="nav-header">
                    <ul class="nav-header-list" id="nav-header-list">
                        <li class="nav-header-link"><a href="${projectLink('reloj/')}">
                            <svg viewBox="0 0 64 64">
                                <circle cx="32" cy="32" r="23"/>
                                <path d="M32 17v15l11 7"/>
                            </svg>Reloj</a></li>
                        <li class="nav-header-link"><a href="${projectLink('clima/')}">
                            <svg viewBox="0 0 64 64">
                                <circle cx="42" cy="20" r="10"/>
                                <path d="M42 3v4M42 33v4M25 20h4M55 20h4M30 8l3 3M51 29l3 3M54 8l-3 3"/>
                                <path d="M17 49h32a8 8 0 0 0 0-16 12 12 0 0 0-23-2 9 9 0 0 0-9 18z"/>
                            </svg>Clima</a></li>
                        <li class="nav-header-home"><a href="${projectLink()}">
                            <img
                                id="logo-header"
                                src="https://res.cloudinary.com/pslzx5jd/image/upload/v1795026582/Dragon-minimalista_blanco_ico.svg"
                                alt="logo-boton volver a inicio"/></a></li>
                        <li class="nav-header-link"><a href="${projectLink('links/')}">
                            <svg viewBox="0 0 64 64">
                                <path d="M26 40l-5 5a10 10 0 0 1-14-14l12-12a10 10 0 0 1 14 0"/>
                                <path d="M38 24l5-5a10 10 0 0 1 14 14L45 45a10 10 0 0 1-14 0"/>
                                <path d="M23 41l18-18"/>
                            </svg>Links</a></li>
                        <li class="nav-header-link"><a href="${projectLink('generador/')}">
                            <svg viewBox="0 0 64 64">
                                <rect x="12" y="28" width="40" height="29" rx="5"/>
                                <path d="M21 28V19a11 11 0 0 1 22 0v9"/>
                                <circle cx="32" cy="41" r="3"/>
                                <path d="M32 44v5"/>
                            </svg>Generador</a></li>
                    </ul>
                </nav>
                <div>          
`;
};
