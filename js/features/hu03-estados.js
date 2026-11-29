/* HU-03 Actualización del estado. Código asistido por IA. */
(function(){
  const app = window.IncidentsApp;

  app.addAction((item, cell) => {
    const selector = app.el('select');
    selector.setAttribute('aria-label', 'Estado de ' + item.id);

    for (const estado of app.Core.statuses) {
      const opcion = app.el('option', estado);
      opcion.value = estado;
      selector.append(opcion);
    }

    selector.value = item.status;

    selector.addEventListener('change', () => {
      const actualizado = app.Core.changeStatus(item, selector.value);
      app.replace(actualizado, 'Estado de ' + item.id + ' actualizado.');
    });

    cell.append(selector);
  });
})();
