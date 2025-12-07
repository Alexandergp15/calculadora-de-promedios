    function calcularPromedio() {
    // Obtener valores de los inputs
    const EP1 = parseFloat(document.getElementById("EP1").value) || 0;
    const CL1 = parseFloat(document.getElementById("CL1").value) || 0;
    const EXP1 = parseFloat(document.getElementById("EXP1").value) || 0;
    const P1 = parseFloat(document.getElementById("P1").value) || 0;

    const TP2 = parseFloat(document.getElementById("TP2").value) || 0;
    const EP2 = parseFloat(document.getElementById("EP2").value) || 0;
    const EXP2 = parseFloat(document.getElementById("EXP2").value) || 0;
    const P2 = parseFloat(document.getElementById("P2").value) || 0;

    const P3 = parseFloat(document.getElementById("P3").value) || 0;
    const CL2 = parseFloat(document.getElementById("CL2").value) || 0;
    const TP3 = parseFloat(document.getElementById("TP3").value) || 0;
    const EF3 = parseFloat(document.getElementById("EF3").value) || 0;

    // Calcular promedios de cada unidad
    const X1 = 0.30 * EP1 + 0.05 * CL1 + 0.35 * EXP1 + 0.30 * P1;
    const X2 = 0.30 * TP2 + 0.30 * EP2 + 0.20 * P2 + 0.20 * EXP2;
    const X3 = 0.30 * P3 + 0.05 * CL2 + 0.35 * TP3 + 0.30 * EF3;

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