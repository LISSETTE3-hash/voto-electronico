// frontend/js/app.js
document.addEventListener("DOMContentLoaded", () => {

  /* ---------------------------------------------
     1) INDEX.HTML → usuario elige candidato
  --------------------------------------------- */
  const btnEnviar = document.getElementById("btnEnviar");
  if (btnEnviar) {
    btnEnviar.addEventListener("click", () => {
      const seleccionado = document.querySelector("input[name='candidato']:checked");

      if (!seleccionado) {
        alert("Seleccione un candidato.");
        return;
      }

      localStorage.setItem("candidatoSeleccionado", seleccionado.value);

      window.location.href = "confirmar.html";
    });

    return;
  }

  /* ---------------------------------------------
     2) CONFIRMAR.HTML → confirmar / cancelar voto
  --------------------------------------------- */
  const btnAccion = document.getElementById("btnAccion");
  if (btnAccion) {

    const candidato = localStorage.getItem("candidatoSeleccionado") || "N/A";
    const span = document.getElementById("candidatoEscogido");
    if (span) span.innerText = candidato;

    btnAccion.addEventListener("click", async () => {
      const opcion = document.querySelector("input[name='accion']:checked");

      if (!opcion) {
        alert("Seleccione confirmar o cancelar.");
        return;
      }

      const confirma = opcion.value === "confirmar";

      try {
        const res = await fetch("http://localhost:4000/api/vote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            group: "1",
            candidate: candidato,
            confirm: confirma
          })
        });

        const data = await res.json();
        console.log("Backend dice:", data);

        // Si hay error, backend envía { error: 'xxx' }
        if (data.error) {
          alert("Error al registrar el voto.");
          return;
        }

        // Guardar datos reales
        localStorage.setItem("ultimoEstado", confirma ? "confirmed" : "cancelled");
        localStorage.setItem("ballotId", data.receiptId);
        localStorage.setItem("codigoConfirmacion", data.code);

        if (confirma) {
          window.location.href = "resultado_confirmado.html";
        } else {
          window.location.href = "resultado_cancelado.html";
        }

      } catch (err) {
        console.error(err);
        alert("Error al conectar con el servidor.");
      }
    });

    return;
  }

  /* ---------------------------------------------
     3) RESULTADO_CONFIRMADO.HTML
  --------------------------------------------- */
  const elConfirmado = document.getElementById("resultadoNombre");
  if (elConfirmado) {
    elConfirmado.innerText = localStorage.getItem("candidatoSeleccionado");

    const code = document.getElementById("codigoConfirmacion");
    if (code) code.innerText = localStorage.getItem("codigoConfirmacion") || "---";

    return;
  }

  /* ---------------------------------------------
     4) RESULTADO_CANCELADO.HTML
  --------------------------------------------- */
  const elCancelado = document.getElementById("resultadoCancelado");
  if (elCancelado) {
    elCancelado.innerText = localStorage.getItem("candidatoSeleccionado");

    const code = document.getElementById("codigoCancelado");
    if (code) code.innerText = localStorage.getItem("codigoConfirmacion") || "---";

    return;
  }

});
