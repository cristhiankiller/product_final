document.addEventListener("DOMContentLoaded", () => {

   
    const acceso = localStorage.getItem("usuarioLogeado");

    if (acceso !== "true") {
        window.location.href = "login.html";
        return;
    }


    function actualizarReloj() {
        const ahora = new Date();
        const formato = ahora.toLocaleDateString() + " - " + ahora.toLocaleTimeString();
        document.getElementById('fecha-hora').innerHTML = "Fecha y Hora Actual: " + formato;
    }

    setInterval(actualizarReloj, 1000);
    actualizarReloj();

    const form = document.getElementById('form-registro');

    

});