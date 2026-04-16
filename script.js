function addnumero(numero){
 const addinput = document.querySelector('.enviar').value
 document.querySelector('.enviar').value = addinput + numero
}
function limpartela(){
    document.querySelector('.enviar').value = ' '
}
function calculo(){
  const addinput = document.querySelector('.enviar').value
  
  document.querySelector('.enviar').value = eval(addinput)
}