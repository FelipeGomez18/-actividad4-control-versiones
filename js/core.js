/* Lógica de dominio. Desarrollo asistido por IA; véase docs/USO_IA.md. */
(function(root,factory){if(typeof module==='object'&&module.exports){module.exports=factory()}else{root.IncidentCore=factory()}})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const priorities=['Alta','Media','Baja'];
  const statuses=['Pendiente','En proceso','Resuelta'];
  const stamp=()=>new Date().toISOString();
  function fields(data){
    const title=String(data.title??'').trim();
    const description=String(data.description??'').trim();
    const priority=data.priority;
    if(title.length<5||title.length>100)throw new Error('El título debe tener entre 5 y 100 caracteres.');
    if(description.length<10||description.length>1000)throw new Error('La descripción debe tener entre 10 y 1000 caracteres.');
    if(!priorities.includes(priority))throw new Error('Selecciona una prioridad válida.');
    return {title,description,priority};
  }
  function create(data,existing,now=stamp()){
    const value=fields(data);
    const max=existing.reduce((m,x)=>Math.max(m,Number(String(x.id).replace('INC-',''))||0),0);
    return {...value,id:'INC-'+String(max+1).padStart(3,'0'),status:'Pendiente',createdAt:now,updatedAt:now};
  }
  function update(item,data,now=stamp()){return {...item,...fields(data),updatedAt:now}}
  function changeStatus(item,status,now=stamp()){
    if(!statuses.includes(status))throw new Error('El estado seleccionado no es válido.');
    return {...item,status,updatedAt:now};
  }
  const normalize=text=>String(text).toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function filter(items,query='',status='Todos'){
    const q=normalize(query.trim());
    return items.filter(x=>(status==='Todos'||x.status===status)&&normalize(x.id+' '+x.title+' '+x.description).includes(q));
  }
  function decode(raw){
    if(raw===null)return null;
    const data=JSON.parse(raw);
    if(!data||data.version!==1||!Array.isArray(data.incidents))throw new Error('El formato guardado no es compatible.');
    const ids=new Set();
    const items=data.incidents.map(x=>{
      if(!x||typeof x!=='object'||typeof x.title!=='string'||typeof x.description!=='string')throw new Error('Registro guardado no válido.');
      const value=fields(x);
      if(typeof x.id!=='string'||!/^INC-\d+$/.test(x.id)||ids.has(x.id)||!statuses.includes(x.status))throw new Error('Registro guardado no válido.');
      if(![x.createdAt,x.updatedAt].every(v=>typeof v==='string'&&Number.isFinite(Date.parse(v))))throw new Error('Fecha guardada no válida.');
      ids.add(x.id);return {...value,id:x.id,status:x.status,createdAt:x.createdAt,updatedAt:x.updatedAt};
    });
    return items;
  }
  const encode=items=>JSON.stringify({version:1,incidents:items});
  function examples(){
    const at='2026-11-28T13:00:00.000Z';
    return [
      {id:'INC-001',title:'Validación del formulario de contacto',description:'El formulario permite enviar el mensaje sin completar el asunto.',priority:'Alta',status:'Pendiente',createdAt:at,updatedAt:at},
      {id:'INC-002',title:'Revisar el menú en pantallas pequeñas',description:'Las opciones del menú necesitan más separación en la vista móvil.',priority:'Media',status:'En proceso',createdAt:at,updatedAt:at},
      {id:'INC-003',title:'Actualizar el texto de ayuda',description:'La explicación del campo de búsqueda debe incluir un ejemplo.',priority:'Baja',status:'Resuelta',createdAt:at,updatedAt:at}
    ];
  }
  return {priorities,statuses,fields,create,update,changeStatus,filter,encode,decode,examples};
});
