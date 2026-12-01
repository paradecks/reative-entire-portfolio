const projectInfo = {
  nexus:{kicker:"CONNECTED INTELLIGENCE / 01",title:"THEORY NEXUS",description:"THEORY NEXUS explores how useful and surprising connections can emerge across different kinds of creative input — images, words, sounds, observations and ideas. Its central ambition is to turn association into a repeatable creative discovery process.",direction:"Build a system that can notice relationships across disciplines and help transform those relationships into new concepts, directions and creative work.",focus:"Developing the core concept, documenting meaningful experiments and defining how discoveries are represented and carried forward.",status:"Active development"},
  theory:{kicker:"CREATIVE SYSTEM ARCHITECTURE / 02",title:"T.H.E.O.R.Y. OS",description:"A foundational creative operating-system vision. Its architecture brings together three broad engines: intelligence to connect information, creative production to turn connections into work, and autonomous commerce to support publishing and business workflows.",direction:"An integrated system with a persistent knowledge structure, creative tools and autonomy governed by clear rules.",focus:"Clarifying the architecture, boundaries, relationships between engines and a practical path from concept to implementation.",status:"Foundation / concept"},
  createflow:{kicker:"CREATIVE AUTOMATION / 03",title:"CREATEFLOW OS",description:"CREATEFLOW OS is a creative workflow concept designed to take mixed source material — especially photography, poetry and music — and help shape it into coordinated products and media.",direction:"A supervised workflow that can prepare photo calendars, art prints, digital downloads, music videos and visual poetry from selected creative inputs.",focus:"Testing the workflow, improving the generated outputs and establishing reliable steps between source material and publishable products.",status:"Prototype"},
  tools:{kicker:"APPAREL & COMMERCE / 04",title:"TOOLS & TIE-DYE",description:"An apparel and creative-commerce venture mixing fabrication culture, practical work ethic, expressive graphics and psychedelic tie-dye energy.",direction:"Build a recognizable visual identity and a focused collection of apparel and creative products, with a direct-to-consumer storefront.",focus:"Collection development, artwork preparation, product presentation and the Shopify / print-on-demand workflow.",status:"Active venture"},
  humanity:{kicker:"EVIDENCE-LED RESEARCH / 05",title:"HUMANITY 2.0",description:"A long-form research project investigating the biology and future of humanity through RNA and mRNA, genetics, epigenetics, neuroscience, consciousness, evolution and the challenges of interstellar settlement.",direction:"Create a structured, evidence-based body of research with clear distinctions between established findings, open questions and hypotheses.",focus:"Organizing chapters, scientific references, diagrams, testable questions and a living bibliography.",status:"Research"},
  payload:{kicker:"ORIGINAL FICTION / 06",title:"THE PAYLOAD",description:"An original science-fiction thriller centered on Tessa Vale, whose ordinary working life begins to intersect with a concealed scientific mystery and questions about humanity's origins and future.",direction:"A suspense-driven story with a gradual reveal, grounded scientific texture and carefully preserved ambiguity around the extraordinary.",focus:"Developing the manuscript, story architecture, character arcs and continuity across the larger narrative.",status:"In development"},
  music:{kicker:"SOUND & IMAGE / 07",title:"MUSIC & DIGITAL MEDIA",description:"A home for original music, audio experiments, visual concepts and digital releases — exploring how sound, image and identity can strengthen one another.",direction:"Develop distinct creative identities and cohesive audio-visual releases while keeping collaborative projects and credits clear.",focus:"Song development, visual identity, release planning and building a consistent archive of original work.",status:"Ongoing creation"}
};
const cards=[...document.querySelectorAll(".project-card")];
const filters=[...document.querySelectorAll(".filter")];
const search=document.getElementById("project-search");
const empty=document.getElementById("empty-state");
function filterProjects(){
  const active=document.querySelector(".filter.active")?.dataset.filter||"all";
  const query=(search.value||"").trim().toLowerCase();
  let shown=0;
  cards.forEach(card=>{
    const categoryMatch=active==="all"||card.dataset.category===active;
    const text=(card.dataset.search+" "+card.innerText).toLowerCase();
    const searchMatch=!query||text.includes(query);
    card.hidden=!(categoryMatch&&searchMatch);
    if(!card.hidden)shown++;
  });
  empty.hidden=shown!==0;
}
filters.forEach(button=>button.addEventListener("click",()=>{
  filters.forEach(item=>item.classList.remove("active"));
  button.classList.add("active");
  filterProjects();
}));
search.addEventListener("input",filterProjects);
const dialog=document.getElementById("project-dialog");
document.querySelectorAll("[data-project]").forEach(button=>button.addEventListener("click",()=>{
  const item=projectInfo[button.dataset.project];
  if(!item)return;
  document.getElementById("dialog-kicker").textContent=item.kicker;
  document.getElementById("dialog-title").textContent=item.title;
  document.getElementById("dialog-description").textContent=item.description;
  document.getElementById("dialog-direction").textContent=item.direction;
  document.getElementById("dialog-focus").textContent=item.focus;
  document.getElementById("dialog-status").textContent=item.status;
  dialog.showModal();
}));
document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close()});
const menu=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menu.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menu.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent=new Date().getFullYear();