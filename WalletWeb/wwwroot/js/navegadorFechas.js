function crearNavegadorFecha({ desde, hasta, periodo, btnAtras, btnAdelante }) {
    const fechaDesde = document.getElementById(desde);
    const fechaHasta = document.getElementById(hasta);
    const selPeriodo = document.getElementById(periodo);
    const btnAtr = document.getElementById(btnAtras);
    const btnAde = document.getElementById(btnAdelante);

    function formatear(f) {
        const y = f.getFullYear();
        const m = String(f.getMonth() + 1).padStart(2, "0");
        const d = String(f.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}`;
    }

    function mover(direccion) {
        const f = fechaDesde.value
            ? new Date(fechaDesde.value + "T00:00:00")
            : new Date();

        const dia = f.getDate();
        const p = selPeriodo.value;

        if (p === "dia") {
            f.setDate(dia + direccion);
        } else if (p === "mes") {
            f.setDate(1);
            f.setMonth(f.getMonth() + direccion);
            const ultimo = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate();
            f.setDate(Math.min(dia, ultimo));
        } else if (p === "anio") {
            f.setDate(1);
            f.setFullYear(f.getFullYear() + direccion);
            const ultimo = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate();
            f.setDate(Math.min(dia, ultimo));
        }

        let nueva = formatear(f);

        if (fechaHasta.value && nueva > fechaHasta.value) {
            nueva = fechaHasta.value;
        }

        if (nueva === fechaDesde.value) return;

        fechaDesde.value = nueva;
        fechaDesde.dispatchEvent(new Event("change", { bubbles: true }));
    }

    function actualizarBoton() {
        btnAde.disabled = !!(fechaDesde.value && fechaHasta.value &&
            fechaDesde.value >= fechaHasta.value);
    }

    fechaDesde.addEventListener("change", actualizarBoton);
    fechaHasta.addEventListener("change", actualizarBoton);
    selPeriodo.addEventListener("change", actualizarBoton);

    btnAtr.addEventListener("click", () => mover(-1));
    btnAde.addEventListener("click", () => mover(1));

    actualizarBoton();
}