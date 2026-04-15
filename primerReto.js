const palabraEsCapicua = function(h) {

 let palabra = h
let palabraDos =""

  for(let i = palabra.length-1; i >= 0; i = i - 1) {
      palabraDos = palabraDos + palabra[i]  
}

  if (palabraDos === palabra) {
  return `la palabra ${palabra} es una palabra capicúa`
  } else {
    return `la palabra ${palabra} No es una palabra capicúa`
  }

}
palabraEsCapicua("abcdfg")