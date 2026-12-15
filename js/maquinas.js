// Este archivo lee el CSV de máquinas y crea una tarjeta por cada máquina.

// Busca el lugar de la página donde se mostrarán las máquinas.
var listaMaquinas = document.getElementById("lista-maquinas");
var estadoMaquinas = document.getElementById("estado-maquinas");

// Carga el archivo CSV desde una ruta relativa.
fetch("datos/maquinas.csv")
  .then(function (respuesta) {
    if (!respuesta.ok) {
      throw new Error("No se ha podido cargar el archivo de máquinas.");
    }
    return respuesta.text();
  })
  .then(function (textoCsv) {
    // Convierte el texto CSV en filas de datos.
    var resultado = Papa.parse(textoCsv, {
      header: true,
      skipEmptyLines: true
    });

    if (resultado.errors.length > 0) {
      throw new Error("El archivo de máquinas tiene errores.");
    }

    // Borra el texto de carga.
    estadoMaquinas.textContent = "";

    resultado.data.forEach(function (maquina) {
      // Crea una tarjeta para cada máquina.
      var tarjeta = document.createElement("article");
      tarjeta.className = "rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-sm";

      var codigo = document.createElement("p");
      codigo.className = "text-sm font-semibold text-amber-600";
      codigo.textContent = maquina.codigo;

      var nombre = document.createElement("h3");
      nombre.className = "mt-2 text-xl font-bold text-slate-900";
      nombre.textContent = maquina.nombre;

      var detalles = document.createElement("dl");
      detalles.className = "mt-4 space-y-2 text-sm text-slate-600";

      añadirDetalle(detalles, "Tipo", maquina.tipo);
      añadirDetalle(detalles, "Año", maquina.anio_adquisicion);
      añadirDetalle(detalles, "Coste por hora", maquina.coste_hora_eur + " €/h");
      añadirDetalle(detalles, "Turnos", maquina.turnos);
      añadirDetalle(detalles, "Sección", maquina.seccion);

      tarjeta.appendChild(codigo);
      tarjeta.appendChild(nombre);
      tarjeta.appendChild(detalles);
      listaMaquinas.appendChild(tarjeta);
    });
  })
  .catch(function (error) {
    estadoMaquinas.textContent = "No se han podido cargar las máquinas.";
    console.error(error);
  });

// Añade una fila de información a la tarjeta.
function añadirDetalle(detalles, etiqueta, valor) {
  var fila = document.createElement("div");
  fila.className = "flex justify-between gap-4";

  var termino = document.createElement("dt");
  termino.className = "font-semibold text-slate-800";
  termino.textContent = etiqueta;

  var descripcion = document.createElement("dd");
  descripcion.textContent = valor;

  fila.appendChild(termino);
  fila.appendChild(descripcion);
  detalles.appendChild(fila);
}
