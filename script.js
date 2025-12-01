let materialsData=[];let selectedRow=null;
const materialInput=document.getElementById("materialInput");
const previewBtn=document.getElementById("previewBtn");
const messageEl=document.getElementById("message");
const batchSection=document.getElementById("batchSection");
const batchList=document.getElementById("batchList");
const downloadBtn=document.getElementById("downloadBtn");

const previewDescription=document.getElementById("previewDescription");
const previewBatch=document.getElementById("previewBatch");
const previewExpire=document.getElementById("previewExpire");
const previewStorage=document.getElementById("previewStorage");
const previewQuantity=document.getElementById("previewQuantity");

window.onload=()=>{fetch("data.json").then(r=>r.json()).then(j=>materialsData=j)};

previewBtn.onclick=()=>{
 let mat=materialInput.value.trim();
 if(!mat){messageEl.textContent="Enter material number";return;}
 let matches=materialsData.filter(x=>x.materialNo===mat);
 if(matches.length===0){messageEl.textContent="Not found";return;}
 if(matches.length===1){use(matches[0]);return;}
 batchList.innerHTML="";batchSection.classList.remove("hidden");
 matches.forEach(row=>{
  let b=document.createElement("button");
  b.textContent=`Batch ${row.batch} | Exp ${row.sled}`;
  b.className="btn secondary";
  b.onclick=()=>{use(row);batchSection.classList.add("hidden");};
  batchList.appendChild(b);
 });
};

function use(row){
 selectedRow=row;
 previewDescription.textContent=row.description;
 previewBatch.textContent="Batch: "+row.batch;
 previewExpire.textContent="Expire: "+row.sled;
 previewStorage.textContent="Storage Bin: "+row.storageBin;
 previewQuantity.textContent="______________";
 downloadBtn.disabled=false;
}

downloadBtn.onclick=()=>{
 const {jsPDF}=window.jspdf;
 let doc=new jsPDF({orientation:"portrait",unit:"mm",format:[100,140]});
 let left=5,width=90;

 // Description big box
 doc.setLineWidth(0.5);
 doc.rect(left,10,width,30);
 doc.setFontSize(20);doc.setFont("helvetica","bold");
 let txt=doc.splitTextToSize(selectedRow.description,80);
 doc.text(txt,50,25,{align:"center"});

 // Basic Data
 let y=45;
 doc.rect(left,y,width,50);
 doc.setFontSize(26);doc.setFont("helvetica","bold");

 doc.setFontSize(20);doc.setFont("helvetica","bold");
 doc.text("Batch: "+selectedRow.batch,left+2,y+20);
 doc.text("Expire: "+selectedRow.sled,left+2,y+32);
 doc.text("Storage Bin: "+selectedRow.storageBin,left+2,y+44);

 // QTY
 y=100;
 doc.rect(left,y,width,25);
 doc.setFontSize(20);doc.text("Quantity",left+2,y+8);
 doc.text("______________",left+2,y+20);

 doc.save("sticker_"+selectedRow.materialNo+".pdf");
};