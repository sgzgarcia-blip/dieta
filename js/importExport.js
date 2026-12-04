(function () {
    "use strict";
    // EXPORTAR LOCALSTORAGE
    document.getElementById("btnExportar").addEventListener("click", () => {

        const datos = {};

        for (let i = 0; i < localStorage.length; i++) {
            const clave = localStorage.key(i);
            datos[clave] = localStorage.getItem(clave);
        }

        const backup = {
            aplicacion: "MiGestorFitness",
            fecha: new Date().toISOString(),
            datos: datos
        };

        const blob = new Blob(
            [JSON.stringify(backup, null, 2)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);

        const enlace = document.createElement("a");
        enlace.href = url;
        enlace.download = `backup_migestorfitness_${new Date().toISOString().slice(0,10)}.json`;

        enlace.click();

        URL.revokeObjectURL(url);
    });


    // IMPORTAR LOCALSTORAGE
    document.getElementById("btnImportar").addEventListener("click", () => {

        document.getElementById("archivoBackup").click();

    });


    document.getElementById("archivoBackup")
    .addEventListener("change", async (event) => {

        const archivo = event.target.files[0];

        if (!archivo) return;

        try {

            const contenido = await archivo.text();
            const backup = JSON.parse(contenido);

            if (
                backup.aplicacion !== "MiGestorFitness" ||
                !backup.datos ||
                typeof backup.datos !== "object" ||
                Array.isArray(backup.datos)
            ) {
                throw new Error("Archivo de backup no válido");
            }

            for (const [clave, valor] of Object.entries(backup.datos)) {
                if (typeof clave !== "string" ||
                    typeof valor !== "string") {
                    throw new Error("Datos del backup incorrectos");
                }
            }

            if (!confirm(
                "¿Restaurar el backup? Se sustituirá todo el LocalStorage de este dominio."
            )) return;

            // Copia de seguridad previa
            const actual = JSON.stringify(
                Object.fromEntries(
                    Object.keys(localStorage).map(
                        clave => [clave, localStorage.getItem(clave)]
                    )
                )
            );

            try {
                localStorage.clear();

                const dataId = document.getElementById("archivoBackup").getAttribute("data-id").split(",");

                for (const [clave, valor] of Object.entries(backup.datos)) {
                    dataId.includes(clave)?localStorage.setItem(clave, valor):localStorage.setItem(clave, JSON.parse(actual)[clave] || valor);
                }
            } catch (error) {
                localStorage.clear();
                Object.entries(JSON.parse(actual)).forEach(
                    ([clave, valor]) => localStorage.setItem(clave, valor)
                );
                throw error;
            }

            alert("Backup restaurado correctamente.");
            location.reload();

        } catch (error) {

            alert("Error al importar: " + error.message);

        } finally {
            event.target.value = "";
        }
    });
})();