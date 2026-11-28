/* HU-01 Registro de incidencias. Código asistido por IA. */
(function(){
  const app=window.IncidentsApp;
  const button=app.el('button','Nueva incidencia','primary');
  button.type='button';
  button.id='new-incident';

  button.addEventListener('click',()=>{
    app.openEditor('Registrar incidencia',null,data=>{
      const item=app.Core.create(data,app.state.incidents);
      app.commit(
        [...app.state.incidents,item],
        'Incidencia '+item.id+' registrada.'
      );
    });
  });

  app.$('toolbar').append(button);
})();
