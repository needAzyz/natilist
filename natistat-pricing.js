// Shared by the builder and quote server. Prices are in TND.
const CONFIG = {
  currency: "TND",
  priceLabel: "one-time",
  placeholderPrices: false,
  groups: [
    { id:"pm", icon:"box", title:"Product management", desc:"Your products, stock and expiration dates.",
      features:[
        { id:"catalog", title:"Product catalog", price:20, desc:"Add, organize and find all your products.",
          items:["Add, edit and delete products","Add product photos and information","Search and filter products","Import and export product lists"] },
        { id:"categories", title:"Categories", price:10, desc:"Group products by category. Requires Product catalog (20 TND)." },
        { id:"codes", title:"Barcodes & QR codes", price:30, desc:"Scan product barcodes and generate QR codes.",
          items:["Scan product barcodes","Generate QR codes for products"] },
        { id:"ai", title:"Camera product recognition", price:200, optionalForDiscount:true, desc:"Identify products with the camera. Optional for the 10% category discount." },
        { id:"stock", title:"Stock management", price:10, desc:"A clear view of what is in stock.",
          items:["Track stock quantities","Record incoming and outgoing stock","Automatic available quantities","Identify low-stock products","Set minimum stock quantities","View stock movement history","Adjust quantities when necessary","Track stock value"] },
        { id:"expiry", title:"Expiration & batch management", price:10, desc:"Control batches and avoid expired products.",
          items:["Record production and expiration dates","Manage several batches of one product","View products approaching expiration","Get alerts before expiration","Identify expired products","Separate expired products from available stock","FEFO handling (first expired, first out)","Track wasted products and quantities","View expiration dates in a calendar"] }
      ] },
    { id:"notif", icon:"bell", title:"Notifications", desc:"Choose how your team gets notified.",
      features:[
        { id:"notif-app", title:"Application notifications", price:10, desc:"Receive notifications directly inside the application." },
        { id:"notif-ext", title:"External notifications", price:10, desc:"Receive notifications through third-party services such as email and WhatsApp." }
      ] },
    { id:"users", icon:"users", title:"Profile", desc:"Manage users, permissions and language.",
      features:[
        { id:"users", title:"User accounts", price:20, desc:"Create and manage multiple user accounts." },
        { id:"roles", title:"Roles & permissions", price:40, desc:"Assign roles and control what each employee can access or modify.",
          items:["Assign roles to employees","Control what each user can access or modify","Manage permissions for different employees"] },
        { id:"language", title:"Multiple languages", price:10, desc:"Switch between English, French and Arabic in Profile." }
      ] },
    { id:"dash", icon:"chart", title:"Dashboard", desc:"An overview of your inventory at a glance.",
      features:[
        { id:"dashboard", title:"Dashboard", price:30, desc:"Important business information in one place.",
          items:["Total products","Current stock overview","Products approaching expiration","Expired products","Low-stock products","Stock statistics and visual charts"] }
      ] }
  ]
};
const units=CONFIG.groups.flatMap(g=>g.features);
function pricing(sel){
  const sum=features=>features.reduce((s,f)=>s+f.price,0);
  const subtotal=sum(units.filter(f=>sel.has(f.id)));
  const full=sel.size===units.length;
  const discounts=full?[{title:'Full app (20%)',amount:subtotal/5}]:CONFIG.groups
    .filter(g=>g.features.every(f=>f.optionalForDiscount||sel.has(f.id)))
    .map(g=>({id:g.id,title:`${g.title} (10%)`,amount:sum(g.features.filter(f=>sel.has(f.id)))/10}));
  const savings=discounts.reduce((s,d)=>s+d.amount,0);
  return {full,subtotal,discounts,savings,total:subtotal-savings};
}
if(typeof module!=='undefined') module.exports={CONFIG,units,pricing};
