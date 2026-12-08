const projects=[
{title:"Restaurant Promotional Poster",category:"posters",label:"Poster Design",thumbnail:"public/portfolio/posters/restaurant-promotion.png"},
{title:"Fashion Sale Poster",category:"posters",label:"Poster Design",thumbnail:"public/portfolio/posters/fashion-sale.png"},
{title:"Product Promotional Poster",category:"posters",label:"Poster Design",thumbnail:"public/portfolio/posters/product-promotion.png"},
{title:"Fresher Resume",category:"resumes",label:"Resume Design",thumbnail:"public/portfolio/resumes/fresher-resume.png",pdf:"public/portfolio/resumes/fresher-resume.pdf"},
{title:"Professional Resume",category:"resumes",label:"Resume Design",thumbnail:"public/portfolio/resumes/professional-resume.png",pdf:"public/portfolio/resumes/professional-resume.pdf"},
{title:"Creative Resume",category:"resumes",label:"Resume Design",thumbnail:"public/portfolio/resumes/creative-resume.png",pdf:"public/portfolio/resumes/creative-resume.pdf"},
{title:"Business Promotion Post",category:"social",label:"Social Media",thumbnail:"public/portfolio/social-media/business-promotion.png"},
{title:"Product Promotion Post",category:"social",label:"Social Media",thumbnail:"public/portfolio/social-media/product-promotion.png"},
{title:"Gym and Fitness Post",category:"social",label:"Social Media",thumbnail:"public/portfolio/social-media/gym-fitness.png"},
{title:"Creative Business Card",category:"cards",label:"Business Card",thumbnail:"public/portfolio/business-cards/creative-front.png",images:["public/portfolio/business-cards/creative-front.png","public/portfolio/business-cards/creative-back.png"],pdf:"public/portfolio/business-cards/creative-business-card.pdf"},
{title:"Corporate Business Card",category:"cards",label:"Business Card",thumbnail:"public/portfolio/business-cards/corporate-front.png",images:["public/portfolio/business-cards/corporate-front.png","public/portfolio/business-cards/corporate-back.png"],pdf:"public/portfolio/business-cards/corporate-business-card.pdf"},
{title:"Luxury Business Card",category:"cards",label:"Business Card",thumbnail:"public/portfolio/business-cards/luxury-front.png",images:["public/portfolio/business-cards/luxury-front.png","public/portfolio/business-cards/luxury-back.png"],pdf:"public/portfolio/business-cards/luxury-business-card.pdf"}
];
let activePortfolioFilter="all";
function toast(message){const el=document.querySelector("#toast");el.textContent=message;el.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
function renderProjects(filter="all"){
 activePortfolioFilter=filter;
 const grid=document.querySelector("#portfolio-grid");const visible=projects.filter(p=>filter==="all"||p.category===filter);
 grid.innerHTML=visible.map(p=>`<article class="project-card" data-category="${p.category}"><div class="project-preview" data-project="${projects.indexOf(p)}"><img src="${p.thumbnail}" alt="${p.title} concept design" loading="lazy"></div><div class="project-info"><small>${p.label} · Concept Design</small><h3>${p.title}</h3><div class="project-actions"><button class="button button-outline view-project" data-project="${projects.indexOf(p)}">View Design</button><button class="button order-similar" data-service="${p.category==="resumes"?"Resume Design":p.category==="posters"?"Poster Design":p.category==="social"?"Social Media Post Design":"Business Card Design"}">Order Similar</button></div></div></article>`).join("");
 bindProjects();
}
function bindProjects(){
 document.querySelectorAll(".view-project,.project-preview").forEach(el=>el.addEventListener("click",()=>openProjectPreview(projects[el.dataset.project])));
 document.querySelectorAll(".order-similar").forEach(el=>el.addEventListener("click",()=>selectService(el.dataset.service)));
}
function openProjectPreview(project){
 const modal=document.querySelector("#lightbox");
 const content=document.querySelector("#modal-content");
 const images=project.images||[project.thumbnail];
 const hasSides=images.length>1;
 let side=0,zoom=1;
 const imageUrl=path=>new URL(path,document.baseURI).href;
 const sideName=index=>index===0?"Front Side":"Back Side";
 content.innerHTML=`<div class="image-viewer">
  <div class="image-toolbar">
   ${hasSides?`<div class="image-side-controls"><button class="image-previous" type="button" aria-label="Previous side">‹ Previous</button><span class="image-side-label">Front Side</span><button class="image-next" type="button" aria-label="Next side">Next ›</button></div>`:""}
   <div class="image-actions">
    ${project.pdf?`<a class="image-open-pdf" href="${imageUrl(project.pdf)}" target="_blank" rel="noopener">Open PDF ↗</a>`:""}
    ${project.pdf?`<div class="image-zoom-controls"><button class="image-zoom-out" type="button" aria-label="Zoom out">−</button><span class="image-zoom-label">100%</span><button class="image-zoom-in" type="button" aria-label="Zoom in">+</button></div>`:""}
    <button class="viewer-fullscreen" type="button">Full screen</button>
   </div>
  </div>
  <div class="image-stage"><img src="${imageUrl(images[0])}" alt="${project.title} ${hasSides?sideName(side):"concept design"}"></div>
 </div>`;
 modal.hidden=false;document.body.style.overflow="hidden";
 const viewer=content.querySelector(".image-viewer");
 const image=content.querySelector(".image-stage img");
 const updateImage=()=>{
  image.src=imageUrl(images[side]);
  image.alt=`${project.title} ${hasSides?sideName(side):"concept design"}`;
  if(hasSides)content.querySelector(".image-side-label").textContent=sideName(side);
  image.style.transform=`scale(${zoom})`;
  content.querySelector(".image-stage").style.overflow=zoom>1?"auto":"hidden";
  if(hasSides){
   content.querySelector(".image-previous").disabled=side===0;
   content.querySelector(".image-next").disabled=side===images.length-1;
  }
  if(project.pdf)content.querySelector(".image-zoom-label").textContent=`${Math.round(zoom*100)}%`;
 };
 if(hasSides){
  content.querySelector(".image-previous").addEventListener("click",()=>{if(side>0){side--;zoom=1;updateImage()}});
  content.querySelector(".image-next").addEventListener("click",()=>{if(side<images.length-1){side++;zoom=1;updateImage()}});
 }
 if(project.pdf){
  content.querySelector(".image-zoom-out").addEventListener("click",()=>{zoom=Math.max(.75,zoom-.25);updateImage()});
  content.querySelector(".image-zoom-in").addEventListener("click",()=>{zoom=Math.min(2.5,zoom+.25);updateImage()});
 }
 content.querySelector(".viewer-fullscreen").addEventListener("click",()=>toggleViewerFullscreen(modal));
 updateImage();
}
function toggleViewerFullscreen(modal){
 if(document.fullscreenElement){document.exitFullscreen?.();return}
 if(modal.requestFullscreen)modal.requestFullscreen().catch(()=>modal.classList.toggle("viewer-fullscreen"));
 else modal.classList.toggle("viewer-fullscreen");
}
function selectService(service){document.querySelector("#service-select").value=service;location.hash="order";document.querySelector("#order").scrollIntoView({behavior:"smooth"});toast(service+" selected")}
renderProjects();
const supabaseSettings=window.TASK500_SUPABASE||{};
function backendConfigured(){
 return typeof supabaseSettings.url==="string"&&/^https:\/\/[^/]+$/.test(supabaseSettings.url)&&typeof supabaseSettings.anonKey==="string"&&supabaseSettings.anonKey.length>20;
}
async function callBackend(functionName,payload){
 if(!backendConfigured())throw new Error("Online orders are not configured yet. Please contact Task500 directly while the secure backend is being connected.");
 const options={method:"POST",headers:{apikey:supabaseSettings.anonKey,Authorization:`Bearer ${supabaseSettings.anonKey}`}};
 if(payload instanceof FormData)options.body=payload;
 else{options.headers["Content-Type"]="application/json";options.body=JSON.stringify(payload)}
 const response=await fetch(`${supabaseSettings.url}/functions/v1/${functionName}`,options);
 let result={};try{result=await response.json()}catch{}
 if(!response.ok)throw new Error(result.error||"The secure service could not complete this request. Please try again.");
 return result;
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProjects(b.dataset.filter)}));
document.querySelectorAll(".view-service").forEach(b=>b.addEventListener("click",()=>{renderProjects(b.dataset.category);location.hash="portfolio";document.querySelector("#portfolio").scrollIntoView({behavior:"smooth"})}));
document.querySelectorAll(".order-service").forEach(b=>b.addEventListener("click",()=>selectService(b.dataset.service)));
document.querySelector(".menu-toggle").addEventListener("click",e=>{const open=document.querySelector(".nav-links").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",open?"true":"false")});
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav-links").classList.remove("open")));
function closeProjectPreview(){
 const modal=document.querySelector("#lightbox");modal.hidden=true;document.body.style.overflow="";
 if(document.fullscreenElement)document.exitFullscreen?.();
}
document.querySelector(".modal-close").addEventListener("click",closeProjectPreview);
document.querySelector("#lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")closeProjectPreview()});
document.querySelectorAll(".faq-item button").forEach(b=>b.addEventListener("click",()=>{const item=b.closest(".faq-item"),open=item.classList.toggle("open");b.setAttribute("aria-expanded",open?"true":"false");b.querySelector("b").textContent=open?"−":"+"}));
document.querySelector("#order-form").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget,error=document.querySelector("#order-error");
 if(!form.checkValidity()){error.textContent="Please complete all required fields correctly.";form.reportValidity();return}
 const files=[...form.querySelectorAll('input[type="file"]')].flatMap(i=>[...i.files]);
 if(files.some(f=>f.size>10*1024*1024)){error.textContent="Each uploaded file must be 10 MB or smaller.";return}
 const allowed=["image/jpeg","image/png","application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
 if(files.some(f=>f.type&&!allowed.includes(f.type))){error.textContent="Please upload only JPG, PNG, PDF or Word files.";return}
 error.textContent="";const submit=form.querySelector(".form-submit");submit.disabled=true;submit.setAttribute("aria-busy","true");
 try{
  const result=await callBackend("customer-order",new FormData(form));
  form.hidden=true;document.querySelector("#generated-order-id").textContent=result.order_id;document.querySelector("#generated-tracking-code").textContent=result.tracking_code;document.querySelector("#order-success").hidden=false;
  document.querySelector("#payment-order-id").textContent=result.order_id;document.querySelector("#payment-service").textContent=new FormData(form).get("service");
  document.querySelector('[name="payment-order"]').value=result.order_id;document.querySelector('[name="payment-tracking-code"]').value=result.tracking_code;
  document.querySelector("#upi-link").href=`upi://pay?pa=${encodeURIComponent("8121565281-3@ybl")}&pn=${encodeURIComponent("Dudekula Aashiq")}&am=500.00&cu=INR&tn=${encodeURIComponent(result.order_id)}`;toast("Order submitted successfully");
 }catch(err){error.textContent=err.message}finally{submit.disabled=false;submit.removeAttribute("aria-busy")}
});
document.querySelector("#view-payment").addEventListener("click",()=>{location.hash="payment";document.querySelector("#payment").scrollIntoView({behavior:"smooth"})});
document.querySelector(".copy-upi").addEventListener("click",async()=>{try{await navigator.clipboard.writeText("8121565281-3@ybl");toast("UPI ID copied")}catch{toast("UPI ID: 8121565281-3@ybl")}});
document.querySelector("#payment-form").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget;if(!form.checkValidity()){form.reportValidity();return}
 const screenshot=form.elements.screenshot.files[0];if(screenshot&&screenshot.size>10*1024*1024){document.querySelector("#proof-message").textContent="Screenshot must be 10 MB or smaller.";return}
 const message=document.querySelector("#proof-message"),submit=form.querySelector('[type="submit"]'),data=new FormData(form);data.set("order_id",data.get("payment-order"));data.set("tracking_code",data.get("payment-tracking-code"));data.set("payment_date",data.get("payment-date"));
 submit.disabled=true;submit.setAttribute("aria-busy","true");message.textContent="";
 try{await callBackend("submit-payment",data);message.textContent="Payment details submitted for manual verification. Your payment is not confirmed until Task500 verifies the bank credit."}
 catch(err){message.textContent=err.message}
 finally{submit.disabled=false;submit.removeAttribute("aria-busy")}
});
document.querySelector("#track-form").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget,data=new FormData(form),result=document.querySelector("#track-result"),submit=form.querySelector('[type="submit"]');
 result.replaceChildren();result.hidden=false;submit.disabled=true;
 try{
  const order=await callBackend("track-order",{order_id:String(data.get("track-id")).trim(),tracking_code:String(data.get("track-code")).trim()});
  const add=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;result.append(el)};
  add("strong",order.order_id);add("p",`Service: ${order.service}`);add("p",`Order status: ${order.status}`);add("p",`Payment status: ${order.payment_status}`);
  if(order.delivery_date)add("p",`Delivery date: ${order.delivery_date}`);
  if(order.deliveries&&order.deliveries.length){add("h3","Completed files");for(const file of order.deliveries){const link=document.createElement("a");link.href=file.url;link.textContent=`Download ${file.name}`;link.rel="noopener";link.className="button";result.append(link)}}
  else add("p","No completed design is currently available for download.");
 }catch(err){const heading=document.createElement("strong"),message=document.createElement("p");heading.textContent="We could not verify this tracking information.";message.textContent=err.message;result.append(heading,message)}
 finally{submit.disabled=false}
});
document.querySelector("#contact-form").addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.checkValidity()){e.currentTarget.reportValidity();return}document.querySelector("#contact-message").textContent="Thank you. This form requires a configured support integration before public launch."});
if(backendConfigured()){
 fetch(`${supabaseSettings.url}/rest/v1/portfolio_projects?select=title,category,label,thumbnail_url,image_urls,pdf_url&active=eq.true&order=created_at.asc`,{headers:{apikey:supabaseSettings.anonKey,Authorization:`Bearer ${supabaseSettings.anonKey}`}})
  .then(async response=>{if(!response.ok)throw new Error(`Portfolio request failed (${response.status}).`);return response.json()})
  .then(rows=>{if(!Array.isArray(rows))throw new Error("Portfolio response was not a project list.");projects.splice(0,projects.length,...rows.map(project=>({title:project.title,category:project.category,label:project.label,thumbnail:project.thumbnail_url,images:Array.isArray(project.image_urls)?project.image_urls:[],pdf:project.pdf_url||undefined})));renderProjects(activePortfolioFilter)})
  .catch(error=>{console.error("Could not load the live portfolio catalog.",error);toast("Could not refresh the portfolio. Showing the saved samples.")});
}
