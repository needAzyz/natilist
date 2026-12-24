// Shared by the builder and quote server. Prices are in TND.
const CONFIG = {
  currency: "TND",
  priceLabel: "one-time",
  placeholderPrices: false,
  groups: [
    { id:"pm", icon:"box", title:"Gestion des produits",
      features:[
        { id:"catalog", title:"Catalogue de produits", price:20, desc:"Ajoutez, organisez et retrouvez vos produits.",
          items:["Ajout, modification et suppression","Photos et fiches produits","Recherche et filtres","Import et export du catalogue"] },
        { id:"categories", title:"Catégories", price:10, desc:"Regroupez les produits par catégorie. Nécessite le catalogue (20 TND)." },
        { id:"codes", title:"Codes-barres et QR codes", price:30, desc:"Scannez les codes-barres et générez des QR codes.",
          items:["Lecture des codes-barres","Création de QR codes par produit"] },
        { id:"ai", title:"Reconnaissance des produits par caméra (IA)", price:200, optionalForDiscount:true, desc:"Cette option est facultative pour obtenir la remise de 10 %." },
        { id:"stock", title:"Gestion des stocks", price:10, desc:"Suivez les quantités disponibles.",
          items:["Suivi des quantités","Entrées et sorties","Calcul du stock disponible","Alertes de stock faible","Seuils minimums","Historique des mouvements","Ajustement des quantités","Valeur du stock"] },
        { id:"expiry", title:"Gestion des lots et des dates de péremption", price:10, desc:"Suivez les lots et évitez les pertes.",
          items:["Dates de production et de péremption","Plusieurs lots par produit","Produits bientôt périmés","Alertes avant échéance","Repérage des produits périmés","Exclusion du stock périmé","Priorité aux lots qui expirent en premier (FEFO)","Suivi des pertes","Calendrier des échéances"] }
      ] },
    { id:"notif", icon:"bell", title:"Notifications",
      features:[
        { id:"notif-app", title:"Notifications dans l’application", price:10, desc:"Recevez les alertes dans Natistat." },
        { id:"notif-ext", title:"Notifications externes", price:10, desc:"Recevez les alertes par e-mail ou WhatsApp." }
      ] },
    { id:"users", icon:"users", title:"Profil",
      features:[
        { id:"users", title:"Comptes utilisateurs", price:20, desc:"Créez et gérez les comptes de votre équipe." },
        { id:"roles", title:"Rôles et autorisations", price:40, desc:"Définissez les droits de chaque membre.",
          items:["Attribution des rôles","Droits de consultation et de modification","Gestion des accès individuels"] },
        { id:"language", title:"Prise en charge de plusieurs langues", price:10, desc:"Choisissez le français, l’anglais ou l’arabe dans le profil." }
      ] },
    { id:"dash", icon:"chart", title:"Tableau de bord",
      features:[
        { id:"dashboard", title:"Tableau de bord", price:30, desc:"Consultez vos indicateurs en un coup d’œil.",
          items:["Nombre de produits","État du stock","Produits bientôt périmés","Produits périmés","Stocks faibles","Statistiques et graphiques"] }
      ] }
  ]
};
const units=CONFIG.groups.flatMap(g=>g.features);
function pricing(sel){
  const sum=features=>features.reduce((s,f)=>s+f.price,0);
  const subtotal=sum(units.filter(f=>sel.has(f.id)));
  const full=sel.size===units.length;
  const discounts=full?[{title:'Application complète (20 %)',amount:subtotal/5}]:CONFIG.groups
    .filter(g=>g.features.every(f=>f.optionalForDiscount||sel.has(f.id)))
    .map(g=>({id:g.id,title:`${g.title} (10%)`,amount:sum(g.features.filter(f=>sel.has(f.id)))/10}));
  const savings=discounts.reduce((s,d)=>s+d.amount,0);
  return {full,subtotal,discounts,savings,total:subtotal-savings};
}
if(typeof module!=='undefined') module.exports={CONFIG,units,pricing};
