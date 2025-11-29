import multiplicar, { dividir } from "./multiplicacionDivision.js";
import { sumar, restar } from "./SumaResta.js";
try {
    console.log(sumar(14,5));
    console.log(restar(65,46));
    console.log(multiplicar(3,4));
    console.log(dividir(10,0));
} catch (error) {
    console.error("Error en división:", error.message);
}