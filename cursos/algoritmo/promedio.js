    function calcularPromedio() {
    // Obtener valores de los inputs
    const EMP1 = parseFloat(document.getElementById("EMP1").value) || 0;
    const CL1 = parseFloat(document.getElementById("CL1").value) || 0;
    const TP1 = parseFloat(document.getElementById("TP1").value) || 0;
    const EP1 = parseFloat(document.getElementById("EP1").value) || 0;

    const EP2 = parseFloat(document.getElementById("EP2").value) || 0;
    const TP2 = parseFloat(document.getElementById("TP2").value) || 0;
    const FO2 = parseFloat(document.getElementById("FO2").value) || 0;
    const EMP2 = parseFloat(document.getElementById("EMP2").value) || 0;

    const TP3 = parseFloat(document.getElementById("TP3").value) || 0;
    const CL2 = parseFloat(document.getElementById("CL2").value) || 0;
    const EMP3 = parseFloat(document.getElementById("EMP3").value) || 0;
    const EF3 = parseFloat(document.getElementById("EF3").value) || 0;

    // Calcular promedios de cada unidad
    const X1 = 0.30 * EMP1 + 0.05 * CL1 + 0.35 * TP1 + 0.30 * EP1;
    const X2 = 0.30 * EP2 + 0.35 * TP2 + 0.05 * FO2 + 0.30 * EMP2;
    const X3 = 0.35 * TP3 + 0.05 * CL2 + 0.30 * EMP3 + 0.30 * EF3;

    // Promedio final
    const notaFinal = 0.30 * X1 + 0.30 * X2 + 0.40 * X3;

    // Determinar estado
    const estado = notaFinal >= 11 ? "✅ Aprobado" : "❌ Desaprobado";

    // Mostrar resultados en pantalla
    document.getElementById("resultados").innerHTML = `
        <div class="cuadro">
        <h3>Primera Unidad</h3>
        <p>X1 = ${X1.toFixed(2)}</p>
        </div>
        <div class="cuadro">
        <h3>Segunda Unidad</h3>
        <p>X2 = ${X2.toFixed(2)}</p>
        </div>
        <div class="cuadro">
        <h3>Tercera Unidad</h3>
        <p>X3 = ${X3.toFixed(2)}</p>
        </div>
        <div class="cuadro-final">
        <h3>Nota Final</h3>
        <p>${notaFinal.toFixed(2)}</p>
        <strong>${estado}</strong>
        </div>
        
        <!-- Tabla de estadística -->
        <div class="tabla-estadistica">
        <h3>Resumen Estadístico</h3>
        <table border="1" cellspacing="0" cellpadding="5">
            <tr><th>Unidad</th><th>Promedio</th></tr>
            <tr><td>Primera Unidad</td><td>${X1.toFixed(2)}</td></tr>
            <tr><td>Segunda Unidad</td><td>${X2.toFixed(2)}</td></tr>
            <tr><td>Tercera Unidad</td><td>${X3.toFixed(2)}</td></tr>
            <tr><th>Nota Final</th><th>${notaFinal.toFixed(2)}</th></tr>
        </table>
        </div>
    `;
    }