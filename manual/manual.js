function calcularPromedioManual() {
  // Unidad 1
  const X1 = 
    parseFloat(document.getElementById("pesoEMP1").value) * parseFloat(document.getElementById("EMP1").value || 0) +
    parseFloat(document.getElementById("pesoCL1").value) * parseFloat(document.getElementById("CL1").value || 0) +
    parseFloat(document.getElementById("pesoTP1").value) * parseFloat(document.getElementById("TP1").value || 0) +
    parseFloat(document.getElementById("pesoEP1").value) * parseFloat(document.getElementById("EP1").value || 0);

  // Unidad 2
  const X2 = 
    parseFloat(document.getElementById("pesoEP2").value) * parseFloat(document.getElementById("EP2").value || 0) +
    parseFloat(document.getElementById("pesoTP2").value) * parseFloat(document.getElementById("TP2").value || 0) +
    parseFloat(document.getElementById("pesoFO2").value) * parseFloat(document.getElementById("FO2").value || 0) +
    parseFloat(document.getElementById("pesoEMP2").value) * parseFloat(document.getElementById("EMP2").value || 0);

  // Unidad 3
  const X3 = 
    parseFloat(document.getElementById("pesoTP3").value) * parseFloat(document.getElementById("TP3").value || 0) +
    parseFloat(document.getElementById("pesoCL2").value) * parseFloat(document.getElementById("CL2").value || 0) +
    parseFloat(document.getElementById("pesoEMP3").value) * parseFloat(document.getElementById("EMP3").value || 0) +
    parseFloat(document.getElementById("pesoEF3").value) * parseFloat(document.getElementById("EF3").value || 0);

  // Promedio final
  const notaFinal = 0.30 * X1 + 0.30 * X2 + 0.40 * X3;

  const estado = notaFinal >= 11 ? "✅ Aprobado" : "❌ Desaprobado";

  document.getElementById("resultados").innerHTML = `
    <div class="cuadro"><h3>Primera Unidad</h3><p>X1 = ${X1.toFixed(2)}</p></div>
    <div class="cuadro"><h3>Segunda Unidad</h3><p>X2 = ${X2.toFixed(2)}</p></div>
    <div class="cuadro"><h3>Tercera Unidad</h3><p>X3 = ${X3.toFixed(2)}</p></div>
    <div class="cuadro-final"><h3>Nota Final</h3><p>${notaFinal.toFixed(2)}</p><strong>${estado}</strong></div>
  `;
}
