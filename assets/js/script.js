let APIMonedas = [];
let arrayMonedas = [];
let arrayHistoriales = [];

async function obtenerInfoMonedas() {
  try {
    const res = await fetch("https://mindicador.cl/api");
    const data = await res.json();
    Object.keys(data).forEach((key) => {
      APIMonedas.push(data[key]);
    });
    monedasAConvertir = APIMonedas.filter((monedas) => monedas.codigo !== undefined && monedas.valor !== 0 && monedas.unidad_medida !== "Porcentaje");
    arrayMonedas = monedasAConvertir;
    llenarLista(arrayMonedas);
  } catch (e) {
    let resultado = document.querySelector("#resultadoConversion");
    resultado.textContent = e.message;
  }
}

obtenerInfoMonedas();

async function llenarLista(listaMonedas) {
  let html = "";
  const lista = document.querySelector("#seleccionMoneda");
  for (monedas of listaMonedas) {
    html += `<option value="${monedas.codigo}">${monedas.nombre}</option>`;
  }
  lista.innerHTML = html;
  convertirMoneda();
}

async function obtenerHistorial(moneda) {
  const historialMoneda = [];
  try {
    const res = await fetch(`https://mindicador.cl/api/${moneda}`);
    const data = await res.json();
    const historial = data.serie;
    for (let i = 0; i < 10; i++) {
      historialMoneda.push({
        fecha: historial[i].fecha.slice(0, 10),
        valor: historial[i].valor,
      });
    }
    return historialMoneda;
  } catch (e) {
    let resultado = document.querySelector("#resultadoConversion");
    resultado.textContent = e.message;
  }
}

function convertirMoneda() {
  const inputMoneda = document.querySelector("#cantidadPesos").value;
  const valorAConsultar = document.querySelector("#seleccionMoneda").value;
  let resultado = document.querySelector("#resultadoConversion");

  let encontrarMoneda = monedasAConvertir.filter((moneda) => moneda.codigo === valorAConsultar);
  renderGrafica(encontrarMoneda[0].codigo);

  let operacion = Number(inputMoneda) / Number(encontrarMoneda[0].valor);
  let total = operacion.toFixed(2);
  resultado.textContent = total;
}

function prepararConfiguracionParaLaGrafica(historialMoneda) {
  const tipoDeGrafica = "line";
  const fechasDeLasMonedas = historialMoneda.map((moneda) => moneda.fecha).reverse();
  const titulo = "Valor";
  const colorDeLinea = "red";
  const valores = historialMoneda.map((moneda) => moneda.valor).reverse();
  const config = {
    type: tipoDeGrafica,
    data: {
      labels: fechasDeLasMonedas,
      datasets: [
        {
          label: titulo,
          backgroundColor: colorDeLinea,
          data: valores,
        },
      ],
    },
  };
  return config;
}

async function renderGrafica(moneda) {
  const grafico = document.getElementById("grafico");
  const historialMoneda = await obtenerHistorial(moneda);
  const config = prepararConfiguracionParaLaGrafica(historialMoneda);
  nuevografico = new Chart(grafico, config);
}

function clearChart() {
  nuevografico.destroy();
}
