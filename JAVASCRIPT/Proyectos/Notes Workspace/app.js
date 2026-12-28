/**
 * Notes Workspace: editor, filtro y favoritos con IndexedDB, respaldo local
 * elegido durante la inicialización, recuperación y exportación JSON.
 * La vista usa texto plano y no promete guardar cuando el medio falla.
 */
(() => {
  "use strict";
  const DB_NAME="curso_notes_workspace_v1"; // Nombre IndexedDB y clave de respaldo históricos.
  const STORE="notes"; // Conserva versión 1 y keyPath id.
  const seed={id:"welcome",title:"Bienvenida al Workspace",tag:"guia",body:"Tus notas se guardan offline en IndexedDB y se renderizan de forma segura.",fav:true};
  let notes=[],activeId=null,db=null,backend="memoria",fallbackRaw=null,dirty=false,busy=true;
  const $=id=>document.getElementById(id);
  const titleEl=$("noteTitle"),tagEl=$("noteTag"),bodyEl=$("noteBody");
  const previewEl=$("notePreview"),statusEl=$("noteStatus"),storeEl=$("noteStorage");
  const listEl=$("notesList"),searchEl=$("noteSearch"),exportBackup=$("btnExportBackup");
  const actions=["btnNewNote","btnSaveNote","btnFavNote","btnDelNote","btnDiscardNote"].map($);
  function setBusy(value){
    busy=value;
    // aria-disabled informa y el guard evita ejecución; no pierde foco al desactivar.
    for(const button of actions){
      const inactive=button.id==="btnDiscardNote"?!dirty:button.id!=="btnNewNote"&&!activeId;
      button.setAttribute("aria-disabled",String(value||inactive));
    }
  }
  function status(message){statusEl.textContent=message;}
  function storage(message){storeEl.textContent=message;}
  function normalize(raw){
    if(!Array.isArray(raw))throw new TypeError("Se esperaba lista de notas");
    const seen=new Set(),items=[];let rejected=false;
    for(const item of raw){
      if(!item||typeof item.id!=="string"||!item.id.trim()||seen.has(item.id)||
        typeof item.title!=="string"||typeof item.body!=="string"||
        (item.tag!=null&&typeof item.tag!=="string")){
        rejected=true;continue;
      }
      if(item.fav!=null&&typeof item.fav!=="boolean")rejected=true;
      seen.add(item.id);
      items.push({id:item.id,title:item.title,tag:item.tag||"",body:item.body,
        fav:item.fav===true,updatedAt:typeof item.updatedAt==="string"?item.updatedAt:""});
    }
    return {items,rejected};
  }
  function openDB(){
    return new Promise((resolve,reject)=>{
      let settled=false,created=false;
      const req=indexedDB.open(DB_NAME,1);
      req.onupgradeneeded=event=>{
        created=event.oldVersion===0;
        // No se borra ni migra un almacén existente.
        if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE,{keyPath:"id"});
      };
      req.onblocked=()=>{settled=true;reject(new Error("Base bloqueada"));};
      req.onerror=()=>{settled=true;reject(req.error);};
      req.onsuccess=()=>{
        if(settled){req.result.close();return;}
        settled=true;resolve({connection:req.result,created});
      };
    });
  }
  function transaction(mode,operation){
    // Resuelve solo cuando la transacción termina, no al éxito preliminar de una petición.
    return new Promise((resolve,reject)=>{
      const tx=db.transaction(STORE,mode);
      const req=operation(tx.objectStore(STORE));
      tx.oncomplete=()=>resolve(req.result);
      tx.onabort=()=>reject(tx.error||new Error("Transacción abortada"));
      tx.onerror=()=>reject(tx.error||req.error||new Error("Transacción fallida"));
    });
  }
  async function persist(next,operation,noteOrId){
    // Una sola fuente por sesión: no se vuelve a escribir otra silenciosamente ante error.
    try{
      if(backend==="IndexedDB"){
        await transaction("readwrite",store=>operation==="delete"?store.delete(noteOrId):store.put(noteOrId));
        return "IndexedDB";
      }
      if(backend==="localStorage"){
        localStorage.setItem(DB_NAME,JSON.stringify(next));
        return "localStorage";
      }
    }catch{
      backend="memoria";
      storage("Falló la escritura; cambios posteriores solo en esta sesión. Exporta JSON para conservarlos.");
    }
    return "memoria";
  }
  function snapshotSeed(){return {...seed,updatedAt:new Date().toISOString()};}
  function selectSourceFromLocal(){
    if(fallbackRaw===null){notes=[];backend="localStorage";return;}
    try{
      const recovered=normalize(JSON.parse(fallbackRaw));
      notes=recovered.items;backend=recovered.rejected?"memoria":"localStorage";
      if(recovered.rejected)storage("Respaldo incompatible: recuperadas notas válidas; original preservado. Solo sesión.");
    }catch{
      notes=[];backend="memoria";storage("Respaldo ilegible; original preservado. Solo sesión.");
    }
  }
  async function initialize(){
    let localReadable=true,created=false;
    try{fallbackRaw=localStorage.getItem(DB_NAME);}catch{localReadable=false;}
    exportBackup.hidden=fallbackRaw===null;
    try{
      const opened=await openDB();db=opened.connection;
      const raw=await transaction("readonly",store=>store.getAll());
      const recovered=normalize(raw);
      // Base vacía más copia histórica local: se abre el respaldo sin destruir la base.
      if(raw.length===0&&fallbackRaw!==null){
        selectSourceFromLocal();
        if(backend==="localStorage")storage("IndexedDB vacío; se está usando el respaldo local histórico.");
      }else{
        notes=recovered.items;backend=recovered.rejected?"memoria":"IndexedDB";
        storage(recovered.rejected?"IndexedDB contiene filas incompatibles; copia intacta, solo sesión.":
          "Medio activo: IndexedDB."+(fallbackRaw!==null?" Hay un respaldo local histórico separado que puedes descargar.":""));
      }
      // Una base existente vacía se mantiene vacía; solo una creación real recibe demo.
      created=opened.created&&raw.length===0&&fallbackRaw===null&&backend==="IndexedDB";
      db.onversionchange=()=>{db.close();if(backend==="IndexedDB"){backend="memoria";storage("Base cerrada por cambio de versión; solo sesión.");}};
    }catch{
      if(db){db.close();db=null;}
      if(localReadable){selectSourceFromLocal();if(backend==="localStorage")storage("IndexedDB no disponible. Medio activo: localStorage.");}
      else{notes=[];backend="memoria";storage("No hay almacenamiento disponible. Solo sesión.");}
      created=localReadable&&fallbackRaw===null&&backend==="localStorage";
    }
    // Solo una inicialización nueva (no un borrado) recibe la muestra.
    if(created&&notes.length===0){
      const note=snapshotSeed();notes=[note];await persist(notes,"put",note);
    }
    selectNote(notes[0]?.id||null);
    setBusy(false);
  }
  function updatePreview(){
    previewEl.textContent=activeId?(titleEl.value.trim()||"Sin título")+"\n\n"+bodyEl.value:"Sin nota seleccionada.";
    $("btnDiscardNote").setAttribute("aria-disabled",String(!dirty||busy));
  }
  function renderList(focusId=null){
    const q=searchEl.value.trim().toLowerCase();
    const filtered=notes.filter(n=>!q||n.title.toLowerCase().includes(q)||n.tag.toLowerCase().includes(q));
    listEl.replaceChildren();
    for(const n of filtered){
      const button=document.createElement("button");
      button.type="button";button.className="note-item"+(n.id===activeId?" is-active":"");button.dataset.id=n.id;
      button.setAttribute("aria-pressed",String(n.id===activeId));
      const strong=document.createElement("strong");strong.textContent=(n.fav?"⭐ ":"")+(n.title||"Sin título");
      const tag=document.createElement("span");tag.className="note-tag";tag.textContent=n.tag?"#"+n.tag:"Sin etiqueta";
      button.append(strong,tag);
      button.addEventListener("click",()=>{
        if(busy)return;
        if(n.id===activeId)return;
        if(dirty){status("Guarda o descarta la edición antes de seleccionar otra nota.");return;}
        selectNote(n.id,document.activeElement===button);
      });
      listEl.appendChild(button);
    }
    if(!filtered.length){const empty=document.createElement("p");empty.textContent="No hay notas coincidentes.";listEl.appendChild(empty);}
    if(focusId)([...listEl.querySelectorAll("button")].find(button=>button.dataset.id===focusId)||searchEl).focus();
  }
  function selectNote(id,restoreFocus=false){
    const note=notes.find(n=>n.id===id);activeId=note?.id||null;
    titleEl.value=note?.title||"";tagEl.value=note?.tag||"";bodyEl.value=note?.body||"";
    for(const field of [titleEl,tagEl,bodyEl])field.disabled=!note;
    dirty=false;updatePreview();
    $("btnFavNote").setAttribute("aria-pressed",String(Boolean(note?.fav)));
    renderList(restoreFocus?id:null);
    setBusy(busy);
  }
  function uniqueId(){
    const base=String(Date.now()),ids=new Set(notes.map(n=>n.id));let id=base,i=0;
    while(ids.has(id))id=base+"-"+(++i);
    return id;
  }
  function edit(){
    if(!activeId)return;
    dirty=true;updatePreview();
  }
  for(const field of [titleEl,tagEl,bodyEl])field.addEventListener("input",edit);
  $("btnDiscardNote").addEventListener("click",()=>{
    if(busy||!dirty)return;selectNote(activeId);status("Edición descartada; se conserva la última versión de la sesión.");
  });
  $("btnNewNote").addEventListener("click",async()=>{
    if(busy)return;
    if(dirty){status("Guarda o descarta la edición antes de crear otra nota.");return;}
    setBusy(true);
    for(const field of [titleEl,tagEl,bodyEl])field.disabled=true;
    const note={id:uniqueId(),title:"Nueva nota",tag:"general",body:"",fav:false,updatedAt:new Date().toISOString()};
    const next=[note,...notes],medium=await persist(next,"put",note);
    notes=next;selectNote(note.id);setBusy(false);titleEl.focus();status("Nota creada en "+medium+".");
  });
  $("btnSaveNote").addEventListener("click",async()=>{
    if(busy||!activeId)return;
    setBusy(true);
    const id=activeId,previous=notes.find(n=>n.id===id);
    const values=[titleEl.value,tagEl.value,bodyEl.value];
    const note={...previous,title:values[0].trim()||"Sin título",tag:values[1].trim(),body:values[2],updatedAt:new Date().toISOString()};
    const next=notes.map(n=>n.id===id?note:n),medium=await persist(next,"put",note);
    notes=next;
    // El usuario puede seguir escribiendo mientras termina una transacción: no sobrescribirlo.
    if(values[0]===titleEl.value&&values[1]===tagEl.value&&values[2]===bodyEl.value)selectNote(id);
    else {dirty=true;renderList();updatePreview();}
    setBusy(false);updatePreview();status("Versión guardada en "+medium+(dirty?"; hay edición posterior sin guardar.":"."));
  });
  $("btnFavNote").addEventListener("click",async()=>{
    if(busy||!activeId)return;
    setBusy(true);
    const note=notes.find(n=>n.id===activeId),updated={...note,fav:!note.fav,updatedAt:new Date().toISOString()};
    const next=notes.map(n=>n.id===updated.id?updated:n),medium=await persist(next,"put",updated);
    notes=next;$("btnFavNote").setAttribute("aria-pressed",String(updated.fav));renderList();
    setBusy(false);updatePreview();status((updated.fav?"Marcada":"Desmarcada")+" como favorita en "+medium+".");
  });
  $("btnDelNote").addEventListener("click",async()=>{
    if(busy||!activeId)return;
    if(dirty){status("Guarda o descarta la edición antes de eliminar.");return;}
    setBusy(true);
    // Mientras se elimina no se aceptan ediciones que quedarían huérfanas.
    for(const field of [titleEl,tagEl,bodyEl])field.disabled=true;
    const id=activeId,next=notes.filter(n=>n.id!==id),medium=await persist(next,"delete",id);
    notes=next;selectNote(notes[0]?.id||null);setBusy(false);(activeId?titleEl:$("btnNewNote")).focus();
    status("Nota eliminada en "+medium+".");
  });
  function download(text,name){
    const blob=new Blob([text],{type:"application/json"}),url=URL.createObjectURL(blob);
    const anchor=document.createElement("a");anchor.href=url;anchor.download=name;
    document.body.appendChild(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  $("btnExportNotes").addEventListener("click",()=>{
    if(busy)return;
    download(JSON.stringify(notes,null,2),"notes-workspace.json");
    status("Exportación de la última versión de sesión iniciada."+(dirty?" La edición sin guardar no se incluye.":""));
  });
  exportBackup.addEventListener("click",()=>{
    if(fallbackRaw!==null)download(fallbackRaw,"notes-workspace-respaldo-original.json");
  });
  searchEl.addEventListener("input",renderList.bind(null,null));
  setBusy(true);initialize();
})();
