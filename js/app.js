/* Vista inicial y servicios compartidos por las cinco mejoras. */
(function(){
  'use strict';
  const Core=window.IncidentCore;
  const state={incidents:Core.examples(),query:'',status:'Todos'};
  const actionRenderers=[];
  const events=new EventTarget();
  const $=id=>document.getElementById(id);
  function el(tag,text,className){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(className)e.className=className;return e}
  function notify(text){$('notice').textContent=text;$('notice').hidden=false}
  function render(){
    const visible=Core.filter(state.incidents,state.query,state.status);
    $('total').textContent=state.incidents.length;
    $('pending').textContent=state.incidents.filter(x=>x.status==='Pendiente').length;
    $('progress').textContent=state.incidents.filter(x=>x.status==='En proceso').length;
    $('resolved').textContent=state.incidents.filter(x=>x.status==='Resuelta').length;
    $('result-count').textContent=visible.length+' de '+state.incidents.length+' registros';
    $('actions-heading').hidden=actionRenderers.length===0;
    const body=$('incident-list');body.replaceChildren();
    for(const item of visible){
      const row=el('tr');row.dataset.id=item.id;
      const main=el('td');main.append(el('span',item.id,'record-id'),el('strong',item.title,'record-title'),el('p',item.description));
      const priority=el('td');priority.append(el('span',item.priority,'badge '+({Alta:'high',Media:'medium',Baja:'low'}[item.priority])));
      const status=el('td');status.append(el('span',item.status,'badge status'));
      row.append(main,priority,status);
      if(actionRenderers.length){const cell=el('td');const actions=el('div',undefined,'actions');for(const renderAction of actionRenderers)renderAction(item,actions);cell.append(actions);row.append(cell)}
      body.append(row);
    }
    $('empty').hidden=visible.length!==0;
  }
  function commit(next,message){state.incidents=next;render();notify(message);events.dispatchEvent(new Event('change'))}
  function replace(item,message){commit(state.incidents.map(x=>x.id===item.id?item:x),message)}
  function closeEditor(){$('editor').hidden=true}
  function openEditor(title,item,onSave){
    const region=$('editor');region.replaceChildren();region.hidden=false;
    const heading=el('h2',title);heading.id='editor-title';region.append(heading);
    const form=el('form');form.noValidate=true;
    const grid=el('div',undefined,'form-grid');
    function field(id,labelText,tag,wide){
      const wrap=el('div',undefined,wide?'wide':'');const label=el('label',labelText);label.htmlFor=id;
      const input=el(tag);input.id=id;input.name=id;input.required=true;wrap.append(label,input);grid.append(wrap);return input;
    }
    const titleInput=field('title','Título de la incidencia','input',false);titleInput.maxLength=100;titleInput.minLength=5;titleInput.value=item?.title??'';
    const priority=field('priority','Prioridad','select',false);for(const p of Core.priorities){const o=el('option',p);o.value=p;priority.append(o)}priority.value=item?.priority??'Media';
    const description=field('description','Descripción','textarea',true);description.maxLength=1000;description.minLength=10;description.value=item?.description??'';
    const error=el('p',undefined,'form-error');error.id='form-error';error.setAttribute('role','alert');error.hidden=true;
    const actions=el('div',undefined,'form-actions');const save=el('button','Guardar incidencia','primary');save.type='submit';const cancel=el('button','Cancelar');cancel.type='button';cancel.addEventListener('click',closeEditor);actions.append(save,cancel);
    form.append(grid,error,actions);form.addEventListener('submit',event=>{event.preventDefault();try{onSave({title:titleInput.value,priority:priority.value,description:description.value});closeEditor()}catch(e){error.textContent=e.message;error.hidden=false}});
    region.append(form);titleInput.focus();
  }
  window.IncidentsApp={Core,state,$,el,events,render,notify,commit,replace,openEditor,closeEditor,addAction(renderer){actionRenderers.push(renderer);render()}};
  render();
})();
