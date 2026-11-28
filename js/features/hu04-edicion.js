/* HU-04 Edición de datos. Código asistido por IA. */
(function(){
  const app = window.IncidentsApp;

  app.addAction((item, cell) => {
    const boton = app.el('button', 'Editar');
    boton.type = 'button';
    boton.setAttribute('aria-label', 'Editar ' + item.id);

    boton.addEventListener('click', () => {
      app.openEditor('Editar ' + item.id, item, datos => {
        const actual = app.state.incidents.find(x => x.id === item.id);
        const actualizado = app.Core.update(actual, datos);
        app.replace(actualizado, 'Datos de ' + item.id + ' actualizados.');
      });
    });

    cell.append(boton);
  });
})();
