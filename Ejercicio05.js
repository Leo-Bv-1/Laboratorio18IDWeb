function cargarUsuarios() {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(usuarios => {
      usuarios.forEach(usuario => {
        console.log(usuario.name);
      });
    })
    .catch(error => {
      console.error('Error al cargar los usuarios:', error);
    });
}

cargarUsuarios();
