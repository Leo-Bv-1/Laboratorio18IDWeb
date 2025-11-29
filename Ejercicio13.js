const texto = "Hola. Cómo estás? Bien!";
const oraciones = texto.split(/[.!?]/).filter(s => s.trim() !== '');
console.log(oraciones);
