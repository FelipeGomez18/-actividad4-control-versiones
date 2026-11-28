/* HU-02 Consulta y filtros. Código asistido por IA. */
(function(){
  const app=window.IncidentsApp;
  const contenedor=app.el('div',undefined,'filters');

  function agregarCampo(id,texto,campo){
    const grupo=app.el('div');
    const etiqueta=app.el('label',texto);
    etiqueta.htmlFor=id;
    campo.id=id;
    grupo.append(etiqueta,campo);
    contenedor.append(grupo);
  }

  const busqueda=app.el('input');
  busqueda.type='search';
  busqueda.placeholder='Código, título o descripción';
  agregarCampo('search','Buscar incidencia',busqueda);

  const estado=app.el('select');
  for(const valor of ['Todos',...app.Core.statuses]){
    const opcion=app.el('option',valor);
    opcion.value=valor;
    estado.append(opcion);
  }
  agregarCampo('status-filter','Filtrar por estado',estado);

  busqueda.addEventListener('input',()=>{
    app.state.query=busqueda.value;
    app.render();
  });

  estado.addEventListener('change',()=>{
    app.state.status=estado.value;
    app.render();
  });

  app.$('filters').append(contenedor);
})();
