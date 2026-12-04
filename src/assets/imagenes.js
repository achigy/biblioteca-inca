const fotos = import.meta.glob(
    './fotos/*.{png,jpg,jpeg,webp,JPG,PNG}',
    {
        eager: true,
        query: '?url',
        import: 'default',
    }
);

export const imagenes = Object.fromEntries(
    Object.entries(fotos).map(([path, url]) => {
        const nombre = path.split('/').pop().split('.')[0];

        return [nombre, url];
    })
);