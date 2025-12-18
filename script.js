function ingresarDatos() {

    const nombre = prompt("Ingrese su nombre completo:");

    const nacimiento = prompt(
        "Ingrese su fecha de nacimiento (formato: AAAA-MM-DD)\nEjemplo: 2006-08-15"
    );

    const sexo = prompt("Ingrese su sexo (M para masculino / F para femenino):");
    const sangre = prompt("Ingrese su tipo de sangre (O+, A+, etc):");

    const alturaPulg = parseFloat(
        prompt("Ingrese su altura en pulgadas (puede usar decimales):")
    );

    const pesoKg = parseFloat(
        prompt("Ingrese su peso en kilogramos:")
    );

    // Calcular edad
    const hoy = new Date();
    const fechaNac = new Date(nacimiento);
    let edad = hoy.getFullYear() - fechaNac.getFullYear();

    if (
        hoy.getMonth() < fechaNac.getMonth() ||
        (hoy.getMonth() === fechaNac.getMonth() && hoy.getDate() < fechaNac.getDate())
    ) {
        edad--;
    }

    // Conversiones
    const alturaCm = (alturaPulg * 2.54).toFixed(2);
    const pesoLb = (pesoKg * 2.20462).toFixed(2);

    // Icono
    let icono = sexo.toUpperCase() === "M" ? "♂️" : "♀️";

    document.getElementById("resultado").innerHTML = `
        <div class="icono">${icono}</div>
        Nombre: ${nombre}<br>
        Fecha de nacimiento: ${nacimiento}<br>
        Edad actual: ${edad} años<br>
        Tipo de sangre: ${sangre}<br>
        Altura: ${alturaCm} cm<br>
        Peso: ${pesoLb} lb
    `;
}