const imgsBackground = [
    'dextar-studio-QmqNSsN-034-unsplash.jpg',
    'marek-piwnicki-cykLz3KqWHI-unsplash.jpg',
    'martin-martz-3_x1FRGAEwY-unsplash.jpg',
    'martin-martz-Cabvlyqilag-unsplash.jpg',
    'martin-martz-Ct1QZIOkMi4-unsplash.jpg',
    'martin-martz-W0NRebXbsjM-unsplash.jpg',
    'steve-a-johnson-_KOIay9QQyI-unsplash.jpg',
    'steve-a-johnson-KVpwBHKnwGw-unsplash.jpg',
    'steve-a-johnson-cm4U9PEtGWY-unsplash.jpg',
    'sebastian-svenson-jlO1is2ndYY-unsplash.jpg',
    'brian-patrick-tagalog-_8hGFBxWD0A-unsplash.jpg',
    'pawel-czerwinski-6lQDFGOB1iw-unsplash.jpg',
    'billy-huynh-W8KTS-mhFUE-unsplash.jpg',
    'adrien-converse-REL986jyuX4-unsplash.jpg',
].map((image) => new URL(`../../assets/img/${image}`, import.meta.url).href);

// se calcula la ruta a partir de donde se carfa el modulo

export const background = () => {
    // se elige una imagen aleatoria a partir de el indice
    const url = imgsBackground[Math.floor(Math.random() * imgsBackground.length)];
    document.body.style.backgroundImage = `url('${url}')`;
};

background();
setInterval(background, 20000);
