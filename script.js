let qr;

function procesarPago() {
    const equipo = document.getElementById('inputEquipo').value;
    const delegado = document.getElementById('inputDelegado').value;
    const categoria = document.getElementById('selectCategoria').value;

    if (!equipo || !delegado) {
        alert("Por favor completa los datos del equipo.");
        return;
    }

    // Simular procesamiento
    alert("Procesando pago... ¡Inscripción Exitosa!");

    // Llenar Ficha
    document.getElementById('resEquipo').innerText = equipo.toUpperCase();
    document.getElementById('resDelegado').innerText = delegado;
    document.getElementById('resCat').innerText = categoria;
    document.getElementById('txtFecha').innerText = new Date().toLocaleDateString();

    // Generar QR
    document.getElementById('qrcode').innerHTML = "";
    qr = new QRCode(document.getElementById("qrcode"), {
        text: `EQUIPO: ${equipo} | CAT: ${categoria} | STATUS: PAGADO`,
        width: 100,
        height: 100
    });

    // Cambiar vistas
    document.getElementById('seccion-registro').classList.add('hidden');
    document.getElementById('seccion-ficha').classList.remove('hidden');
    
    // Iniciar Audio (tras interacción)
    const audio = document.getElementById('audioAniversario');
    audio.muted = false;
    audio.play();

    alert(`¡Inscrito con éxito! El equipo ${equipo} ya es parte del 4° Aniversario.`);
    // Aquí puedes llamar a tu función de generar carnet
}

function descargarFicha() {
    const ficha = document.getElementById('ficha-digital');
    html2canvas(ficha).then(canvas => {
        const link = document.createElement('a');
        link.download = 'Ficha_LaBombonera.png';
        link.href = canvas.toDataURL();
        link.click();
    });
}

function generarQR(texto) {
    const contenedorQR = document.getElementById("qrcode");
    contenedorQR.innerHTML = ""; // Limpiar previo

    // Determinar tamaño según el ancho de la pantalla
    const anchoPantalla = window.innerWidth;
    const tamanoQR = anchoPantalla < 450 ? 80 : 100;

    qr = new QRCode(contenedorQR, {
        text: texto,
        width: tamanoQR,
        height: tamanoQR,
        colorDark : "#003566",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
}