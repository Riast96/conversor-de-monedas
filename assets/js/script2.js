let APIMonedas = [];
async function ObtenerAPIMonedas() {
    const res = await fetch("https://mindicador.cl/api");
    const data = await res.json();
    APIMonedas = data;
    console.log(APIMonedas);
}

ObtenerAPIMonedas();

// obtener datos de la api y transformarlos para poder filtrarlos
// llenar la lista con los datos filtrados
// obtener los valores que ingresa el usuario y hacer la conversion a los valores requeridos
// obtener datos historicos de los valores 
// llenar el grafico con los datos historicos
// mostrar el grafico