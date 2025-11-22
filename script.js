let pantalla = document.querySelector(".pantalla");
let botones = document.querySelectorAll(".btn");

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        let valor = boton.textContent.trim();

        // Botón C
        if (valor === "C") {
            pantalla.textContent = "0";
            return;
        }

        // Botón Del
        if (valor === "Del") {
            pantalla.textContent = pantalla.textContent.slice(0, -1);
            if (pantalla.textContent === "") pantalla.textContent = "0";
            return;
        }

        // Botón =
        if (valor === "=") {
            try {
                let operacion = pantalla.textContent;

                /* ---- Conversión de símbolos ---- */
                operacion = operacion
                    .replace(/x/g, "*")
                    .replace(/÷/g, "/")
                    .replace(/π/g, "Math.PI")
                    .replace(/\be\b/g, "Math.E")
                    .replace(/\^/g, "**")
                    .replace(/%/g, "/100");

                // --- Raíz cuadrada: √n → Math.sqrt(n) ---
                operacion = operacion.replace(/√(\d+(\.\d+)?)/g, "Math.sqrt($1)");

                // --- Cuadrado: ² → **2 ---
                operacion = operacion.replace(/²/g, "**2");

                pantalla.textContent = eval(operacion);
            } catch {
                pantalla.textContent = "Error";
            }
            return;
        }

        // Si pantalla está en 0, reemplazar
        if (pantalla.textContent === "0") {
            pantalla.textContent = valor;
        } else {
            pantalla.textContent += valor;
        }
    });
});
