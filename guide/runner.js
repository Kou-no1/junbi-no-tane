window.runJunbiGuideAction = async function(doc,action) {
  const wait = ms=>new Promise(r=>setTimeout(r,ms));
  const get=s=>{const x=doc.querySelector(s);if(!x)throw Error("Missing guide target "+s);return x};
  for(const command of (action||"").split(";").filter(Boolean)){
    const [kind,selector,value]=command.split("|");
    if(kind==="repeat"){for(let n=0;n<Number(value);n++){const x=doc.querySelector(selector);if(!x)break;x.click();await wait(150)}}
    else {const x=get(selector);if(kind==="click"){x.click()}else if(kind==="fill"||kind==="select"){x.value=value;x.dispatchEvent(new doc.defaultView.Event("input",{bubbles:true}));x.dispatchEvent(new doc.defaultView.Event("change",{bubbles:true}))}else if(kind==="check"){x.checked=true;x.dispatchEvent(new doc.defaultView.Event("change",{bubbles:true}))}else throw Error("Unknown action");await wait(160)}
  }
};
window.focusJunbiGuideTarget=function(doc,selector){
  doc.querySelectorAll("[data-guide-focus]").forEach(e=>{e.style.outline=e.dataset.guideOldOutline||"";e.style.outlineOffset=e.dataset.guideOldOffset||"";delete e.dataset.guideFocus});
  const el=doc.querySelector(selector);if(!el)return;
  el.dataset.guideOldOutline=el.style.outline;el.dataset.guideOldOffset=el.style.outlineOffset;el.dataset.guideFocus="1";el.style.outline="4px solid #cf7c13";el.style.outlineOffset="3px";el.scrollIntoView({block:"center",inline:"nearest",behavior:"instant"});
};
