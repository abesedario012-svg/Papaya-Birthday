function verificar() {
 const contraseña = "papayaeselmejor";
 const ingreso = document.getElementById("clave").value.toLowerCase();

  if (ingreso === contraseña) {
   document.getElementById("mensaje").style.display = "block";
 }else{
   alert("Contraseña incorrecta. Vuelve a intentar")
}
}

