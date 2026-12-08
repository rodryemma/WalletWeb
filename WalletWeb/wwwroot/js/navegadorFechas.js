function crearNavegadorRango({ desde, hasta }) {
    const el = (id) => document.getElementById(id);

    const fechaDesde = el(desde.input);
    const fechaHasta = el(hasta.input);

    const nav = {
        desde: {
            input: fechaDesde,
            periodo: el(desde.periodo),
            atras: el(desde.btnAtras),
            adelante: el(desde.btnAdelante)
        },
        hasta: {
            input: fechaHasta,
            periodo: el(hasta.periodo),
            atras: el(hasta.btnAtras),
            adelante: el(hasta.btnAdelante)
        }
    };

    function formatear(f) {
        const y = f.getFullYear();
        const m = String(f.getMonth() + 1).padStart(2, "0");
        const d = String(f.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}`;
    }

    function desplazar(valor, periodo, direccion) {
        const f = valor ? new Date(valor + "T00:00:00") : new Date();
        const dia = f.getDate();

        if (periodo === "dia") {
            f.setDate(dia + direccion);
        } else if (periodo === "mes") {
            f.setDate(1);
            f.setMonth(f.getMonth() + direccion);
            const ultimo = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate();
            f.setDate(Math.min(dia, ultimo));
        } else if (periodo === "anio") {
            f.setDate(1);
            f.setFullYear(f.getFullYear() + direccion);
            const ultimo = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate();
            f.setDate(Math.min(dia, ultimo));
        }
        return formatear(f);
    }

    function mover(cual, direccion) {
        const { input, periodo } = nav[cual];
        let nueva = desplazar(input.value, periodo.value, direccion);

        if (cual === "desde" && fechaHasta.value && nueva > fechaHasta.value) {
            nueva = fechaHasta.value;
        }
        if (cual === "hasta" && fechaDesde.value && nueva < fechaDesde.value) {
            nueva = fechaDesde.value;
        }

        if (nueva === input.value) return;

        input.value = nueva;
        input.dispatchEvent(new Event("change", { bubbles: true }));
    }

    function actualizarBotones() {
        const d = fechaDesde.value;
        const h = fechaHasta.value;
        const igualOInvertido = !!(d && h && d >= h);

        nav.desde.adelante.disabled = igualOInvertido;
        nav.hasta.atras.disabled = igualOInvertido;
    }

    function validarRango(origen) {
        const d = fechaDesde.value;
        const h = fechaHasta.value;

        if (d && h && d > h) {
            if (origen === "desde") fechaDesde.value = h;
            else fechaHasta.value = d;
        }

        fechaDesde.max = fechaHasta.value || "";
        fechaHasta.min = fechaDesde.value || "";

        actualizarBotones();
    }

    fechaDesde.addEventListener("change", () => validarRango("desde"));
    fechaHasta.addEventListener("change", () => validarRango("hasta"));

    nav.desde.atras.addEventListener("click", () => mover("desde", -1));
    nav.desde.adelante.addEventListener("click", () => mover("desde", 1));
    nav.hasta.atras.addEventListener("click", () => mover("hasta", -1));
    nav.hasta.adelante.addEventListener("click", () => mover("hasta", 1));

    validarRango();
}