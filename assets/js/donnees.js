// === À MODIFIER ===
const WHATSAPP = "221762975525";   // votre numéro, sans + ni espaces
const EMAIL = "diwambsdigital@gmail.com";  // votre e-mail
const TELEPHONE = "+221 76 297 55 25";
// Mettez le lien de vos pages à la place de "#"
const RESEAUX = { facebook: "https://www.facebook.com/share/1FeSNwuJmz/", instagram: "https://www.instagram.com/diwambs?dmpr=MTBmMzB3ejJlbnV3dg==", linkedin: "https://www.linkedin.com/in/diwambs-digital-51045a459?utm_source=share_via&utm_content=profile&utm_medium=member_android", tiktok: "https://www.tiktok.com/@diwambs.digital?_r=1&_t=ZS-9Ch3u3GEy61" };
// Photos dans assets/img/equipe/
const EQUIPE = [
  { nom: "Aminata Thiam", role: "Informaticienne gestionnaire", photo: "amina.jpg" },
  { nom: "Dicko Diallo Diedhiou", role: "Informaticienne gestionnaire", photo: "dicko.jpeg" }
];
// Remplacez "Sur devis" par vos prix, ex : "50 000 FCFA"
const TARIFS = [
  { nom: "Bureautique et CV", prix: "Sur devis", services: ["CV et lettre de motivation", "Word, Excel, PowerPoint", "Installation, Office, compte Microsoft"] },
  { nom: "Visibilité", prix: "Sur devis", services: ["Fiche Google", "Vidéo publicitaire", "Affiches et marketing digital"] },
  { nom: "Web et applications", prix: "Sur devis", services: ["Site vitrine ou WordPress", "Maquettes d’application", "Application web, mobile ou desktop", "Management stratégique"] }
];

// Images à placer dans assets/img/projets/
const PROJETS = [
  { titre: "Exemple : site vitrine pour une boutique", image: "projet1.png" },
  { titre: "Exemple : maquette d'application", image: "projet3.png" },
  { titre: "Exemple : application de gestion de stock", image: "projet4.png" }
];
// Images à placer dans assets/img/pubs/  ex : { titre: "Promo", image: "promo.jpg" }
const PUBS = [ { titre: " ", image: "pub1.jpeg" } ,
  { titre: " ", image: "pub2.jpeg" },
  { titre: " ", image: "pub3.jpeg" },{ titre: " ", image: "pub4.jpeg" }
  ];

function afficher(id, dossier, liste) {
  document.getElementById(id).innerHTML = liste.map(p => `<div class="col-md-6 col-lg-4">
    <img class="shot" alt="${p.titre}" src="${p.image ? `assets/img/${dossier}/${p.image}` : "assets/img/logo-bleu.svg"}">
    <h5 class="mt-2 text-center">${p.titre}</h5></div>`).join("");
}
afficher("liste-projets", "projets", PROJETS);
afficher("liste-pubs", "pubs", PUBS);

const wa = t => "https://wa.me/" + WHATSAPP + (t ? "?text=" + encodeURIComponent(t) : "");
const $ = id => document.getElementById(id);
const icones = l => Object.entries(l).map(([n, u]) => `<a href="${u}" class="${n}" aria-label="${n}" target="_blank" rel="noopener"><i class="bi bi-${n}"></i></a>`).join("");
const reseaux = icones({ ...RESEAUX, whatsapp: wa() });
$("reseaux").innerHTML = reseaux;
$("liste-equipe").innerHTML = EQUIPE.map(m => `<div class="col-lg-6"><div class="member d-flex align-items-start h-100">
  <div class="pic"><img src="assets/img/equipe/${m.photo}" class="img-fluid" alt="${m.nom}" onerror="this.onerror=null;this.src='assets/img/favicon.png'" style="width:150px;height:150px;object-fit:cover"></div>
  <div class="member-info"><h4>${m.nom}</h4><span>${m.role}</span><p>Membre de l’équipe DIWAMBS</p><div class="social">${reseaux}</div></div></div></div>`).join("");
$("liste-tarifs").innerHTML = TARIFS.map((t, i) => `<div class="col-lg-4"><div class="box h-100 ${i === 1 ? "featured" : ""}"><h3>${t.nom}</h3><h4>${t.prix}</h4>
  <ul>${t.services.map(s => `<li><i class="bx bx-check"></i> ${s}</li>`).join("")}</ul>
  <a class="buy-btn" target="_blank" rel="noopener" href="${wa("Bonjour, je souhaite un devis : " + t.nom)}">Demander le prix</a></div></div>`).join("");
document.querySelectorAll("[data-wa]").forEach(a => a.href = wa());
for (const p of ["c-", "p-"]) { $(p + "mail").textContent = EMAIL; $(p + "tel").textContent = TELEPHONE; }
// Sans serveur : les formulaires ouvrent WhatsApp avec le message prêt
$("f-contact").onsubmit = e => { e.preventDefault(); window.open(wa(`Nom : ${$("nom").value}\nE-mail : ${$("mail").value}\nSujet : ${$("sujet").value}\n${$("msg").value}`), "_blank"); };
$("f-news").onsubmit = e => { e.preventDefault(); window.open(wa("Je souhaite recevoir vos offres. Mon e-mail : " + $("news").value), "_blank"); };
