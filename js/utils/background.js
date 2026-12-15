const imgsBackground = [
    'dextar-studio-QmqNSsN-034-unsplash.jpg',
    'marek-piwnicki-cykLz3KqWHI-unsplash.jpg',
    'martin-martz-3_x1FRGAEwY-unsplash.jpg',
    'martin-martz-Cabvlyqilag-unsplash.jpg',
    'martin-martz-Ct1QZIOkMi4-unsplash.jpg',
    'martin-martz-W0NRebXbsjM-unsplash.jpg',
].map((image) => new URL(`../../assets/img/${image}`, import.meta.url).href);

// se calcula la ruta a partir de donde se carfa el modulo

const background = () => {
    // se elige una imagen aleatoria a partir de el indice
    const url = imgsBackground[Math.floor(Math.random() * imgsBackground.length)];
    document.body.style.backgroundImage = `url('${url}')`;
};

background();

setInterval(background, 20000);
