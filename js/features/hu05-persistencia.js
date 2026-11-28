/* HU-05 Persistencia local. Código asistido por IA. */
(function(){
  const app=window.IncidentsApp;
  const clave='mantenimiento_incidencias_v1';
  let lecturaCorrecta=true;

  function advertir(mensaje){
    app.$('storage-warning').textContent=mensaje;
    app.$('storage-warning').hidden=false;
    app.$('storage-info').textContent=
      'Los cambios permanecen disponibles durante esta sesión.';
  }

  try{
    const guardados=app.Core.decode(localStorage.getItem(clave));
    if(guardados!==null){
      app.state.incidents=guardados;
      app.render();
      app.$('storage-info').textContent=
        'Registros recuperados de este navegador.';
    }else{
      app.$('storage-info').textContent=
        'Los registros se guardarán al registrar o modificar.';
    }
  }catch(error){
    lecturaCorrecta=false;
    advertir(
      'No se pudo leer el almacenamiento local. '+
      'Se muestran ejemplos temporales y se conserva el contenido original.'
    );
  }

  app.events.addEventListener('change',()=>{
    if(!lecturaCorrecta)return;
    try{
      localStorage.setItem(clave,app.Core.encode(app.state.incidents));
      app.$('storage-warning').hidden=true;
      app.$('storage-info').textContent=
        'Datos guardados en este navegador.';
    }catch(error){
      advertir(
        'El navegador no permitió guardar los cambios. '+
        'Pueden perderse al cerrar o recargar esta sesión.'
      );
    }
  });
})();
