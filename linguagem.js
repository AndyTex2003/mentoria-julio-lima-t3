function linguagemDosGatosECachorros(animal) {
    if (animal == 'cachorro')
        return 'au-au'
    else if (animal == 'gato')
        return 'miau'
    else
        return 'Informe gato ou cachorro'
}
console.log(linguagemDosGatosECachorros('gato'))
console.log(linguagemDosGatosECachorros('cachorro'))