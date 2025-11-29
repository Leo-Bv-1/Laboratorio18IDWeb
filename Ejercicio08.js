document.getElementById("boton").addEventListener("click", async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/2');
        const usuario = await response.json();
        const contenedor = document.getElementById('infoUsuario');
        contenedor.innerHTML = `
            <h3>Usuario</h3>
            <p><strong>Nombre:</strong> ${usuario.name}</p>
            <p><strong>Email:</strong> ${usuario.email}</p>
            <p><strong>Ciudad:</strong> ${usuario.address.city}</p>
        `;
    } catch(error) {
            console.error('Error al cargar el usuario:', error);
    };
});