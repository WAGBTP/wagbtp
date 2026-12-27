import logoAsset from "@/assets/logo-wag-construction.png";
import accueilHeroAsset from "@/assets/accueil-hero-villa.png";
import airFranceCargoAsset from "@/assets/airfrance-cargo-parking-bornes.jpg";
import cantineMontmirailApresAsset from "@/assets/facade-cantine-montmirail-renovee.jpg";
import cantineMontmirailAvantAsset from "@/assets/cantine-montmirail-avant.png";
import gendarmerieAvantAsset from "@/assets/gendarmerie-avant.jpg";
import gendarmerieApresSurvilliersAsset from "@/assets/gendarmerie-survilliers-apres.png";
import gendarmerieGrosOeuvreAsset from "@/assets/gendarmerie-gros-oeuvre.jpg";
import gendarmerieInterieurAsset from "@/assets/gendarmerie-interieur.jpg";
import gendarmerieEntreeAsset from "@/assets/gendarmerie-entree.png";
import gendarmerieVrdAsset from "@/assets/gendarmerie-vrd.jpg";
import wag2Asset from "@/assets/wag2.png";
import pavillonThiaisCuisineRenoveeAsset from "@/assets/pavillon-thiais-cuisine-renovee.png";
import pavillonThiaisEscalierAsset from "@/assets/pavillon-thiais-escalier.jpg";
import haussmannienDaruAvantAsset from "@/assets/haussmannien-daru-avant.jpg";
import haussmannienDaruApresAsset from "@/assets/haussmannien-daru-apres.jpg";
import daruCouloirRenoveAsset from "@/assets/daru-couloir-renove.jpg";
import daruParquetCouloirAsset from "@/assets/daru-parquet-couloir.jpg";
import soignollesApresAsset from "@/assets/soignolles-apres.jpg";
import soignollesCharpenteAsset from "@/assets/soignolles-charpente.jpg";
import soignollesCouvertureAsset from "@/assets/soignolles-couverture.jpg";
import soignollesGrosOeuvreAsset from "@/assets/soignolles-gros-oeuvre.jpg";
import localProPiecePierreAsset from "@/assets/local-pro-piece-pierre.jpg";
import localProCouloirAsset from "@/assets/local-pro-couloir.jpg";
import localProReserveAsset from "@/assets/local-pro-reserve.jpg";
import localProFacadeCourAsset from "@/assets/local-pro-facade-cour.jpg";
import localProPlateauCarreleAsset from "@/assets/local-pro-plateau-carrele.jpg";
import maisonsJardinAsset from "@/assets/maisons-individuelles-jardin.webp";
import maisonTerrasseAsset from "@/assets/maison-individuelle-terrasse.webp";
import maisonsPiscineAsset from "@/assets/maisons-individuelles-piscine.webp";
import sdbAvantAsset from "@/assets/sdb-particulier-avant.png";
import sdbApresAsset from "@/assets/sdb-particulier-apres.png";
import cuisineAvantAsset from "@/assets/cuisine-particulier-avant.png";
import cuisineApresAsset from "@/assets/cuisine-particulier-apres.png";
import clotureAsset from "@/assets/pavillon-cloture-renovee.png";
import daruChantierAsset from "@/assets/daru-chantier-parquet.png";
import localProSalleCarreleeAsset from "@/assets/local-pro-salle-carrelee.jpg";

export const img = {
  logo: logoAsset,
  hero: accueilHeroAsset,
  particuliersHero: wag2Asset,
  entreprisesHero: localProFacadeCourAsset,
  cantineMontmirailAvant: cantineMontmirailAvantAsset,
  cantineMontmirailApres: cantineMontmirailApresAsset,
  gendarmerieAvant: gendarmerieAvantAsset,
  gendarmerieApres: gendarmerieApresSurvilliersAsset,
};


export const pavillonThiais = {
  titre: "Pavillon Thiais",
  resume: "Rénovation d'un pavillon à Thiais, des espaces intérieurs jusqu'à la façade.",
  galerie: [
    {
      image: pavillonThiaisCuisineRenoveeAsset,
      alt: "Cuisine rénovée lumineuse et épurée avec îlot central dans le pavillon de Thiais",
      legende: "Cuisine et îlot central",
    },
    {
      image: pavillonThiaisEscalierAsset,
      alt: "Escalier courbe rénové dans le pavillon de Thiais",
      legende: "Escalier intérieur",
    },
    {
      image: clotureAsset,
      alt: "Façade et clôture rénovées en enduit blanc cassé",
      legende: "Façade et clôture rénovées",
    },
  ],
};

export const appartementHaussmannien = {
  titre: "Appartement haussmannien — rue Daru",
  resume:
    "Rénovation du séjour avec remise en état des décors, des murs et du parquet en point de Hongrie, parquet posé à l'anglaise.",
  avant: haussmannienDaruAvantAsset,
  apres: haussmannienDaruApresAsset,
  galerie: [
    {
      image: daruParquetCouloirAsset,
      alt: "Couloir rénové avec parquet en point de Hongrie rue Daru",
      legende: "Parquet en point de Hongrie",
    },
    {
      image: daruCouloirRenoveAsset,
      alt: "Couloir haussmannien rénové avec moulures rue Daru",
      legende: "Moulures et finitions",
    },
    {
      image: daruChantierAsset,
      alt: "Compagnon WAG Construction reprenant le parquet en point de Hongrie rue Daru",
      legende: "Reprise du parquet en cours",
    },
  ],
};

export const maisonsIndividuelles = {
  titre: "Maisons individuelles",
  galerie: [
    {
      image: maisonTerrasseAsset,
      alt: "Maison individuelle blanche à toiture bleue, terrasse couverte en bois et volets en bois",
      legende: "Terrasse couverte et volets bois",
    },
    {
      image: maisonsPiscineAsset,
      alt: "Maisons individuelles autour d'une piscine entourée de pierre naturelle",
      legende: "Piscine et abords en pierre",
    },
    {
      image: maisonsJardinAsset,
      alt: "Deux maisons individuelles à toiture bleue, allées en pierre et jardin planté",
      legende: "Allées et jardin paysager",
    },
  ],
};

export const constructionSoignolles = {
  titre: "Construction à Soignolles",
  resume:
    "Construction de logements, du gros œuvre à la livraison : maçonnerie, charpente, couverture, menuiseries et façades.",
  galerie: [
    {
      image: soignollesGrosOeuvreAsset,
      alt: "Maçonnerie et pose de la charpente du chantier de Soignolles",
      legende: "Gros œuvre et charpente",
    },
    {
      image: soignollesCharpenteAsset,
      alt: "Charpente en cours de pose sur le chantier de Soignolles",
      legende: "Pose de la charpente",
    },
    {
      image: soignollesCouvertureAsset,
      alt: "Couverture et menuiseries en cours sur le chantier de Soignolles",
      legende: "Couverture et menuiseries",
    },
    {
      image: soignollesApresAsset,
      alt: "Logements de Soignolles après réalisation des façades",
      legende: "Façades après travaux",
    },
  ],
};

export const renovationLocalProfessionnel = {
  titre: "Rénovation d'un local professionnel",
  resume:
    "Remise en état complète des espaces intérieurs : supports, peintures, sols carrelés, éclairage et accès sur cour.",
  galerie: [
    {
      image: localProPiecePierreAsset,
      alt: "Pièce rénovée avec mur en pierre apparent dans un local professionnel",
      legende: "Pierre apparente et finitions",
    },
    {
      image: localProCouloirAsset,
      alt: "Circulation rénovée et éclairée dans un local professionnel",
      legende: "Circulations intérieures",
    },
    {
      image: localProPlateauCarreleAsset,
      alt: "Plateau professionnel rénové avec sol carrelé et éclairage",
      legende: "Plateau principal",
    },
    {
      image: localProSalleCarreleeAsset,
      alt: "Salle annexe rénovée dans un local professionnel",
      legende: "Salle annexe",
    },
    {
      image: localProReserveAsset,
      alt: "Réserve carrelée remise en état dans un local professionnel",
      legende: "Réserve",
    },
  ],
};

export const company = {
  name: "WAG Construction",
  tagline: "Votre vision, notre expertise chantier",
  promesse:
    "WAG Construction pilote vos travaux tous corps d'état, de l'étude de votre besoin à la réception des travaux, avec un interlocuteur unique et un suivi de chantier rigoureux.",
  phone: "01 86 04 19 91",
  phoneHref: "tel:+33186041991",
  phoneGuadeloupe: "+590 690 56 29 71",
  phoneGuadeloupeHref: "tel:+590690562971",
  email: "contact.wagconstruction@gmail.com",
  address: "59 rue de Ponthieu, 75008 Paris",
  zones: "France et Guadeloupe",
  delaiReponse: "Réponse sous 24 à 48h ouvrées",
  experience: "plus de 25 ans",
};

export const valeurs = [
  {
    titre: "Co-construction",
    texte: "Des solutions sur-mesure élaborées avec le maître d'ouvrage, à chaque étape.",
  },
  {
    titre: "Éco-construction",
    texte: "Matériaux responsables et gestion rigoureuse des déchets de chantier.",
  },
  {
    titre: "Innovation",
    texte: "Outils numériques, BIM et suivi digital de chantier partagé avec le client.",
  },
  {
    titre: "Rigueur & qualité",
    texte: "Organisation stricte, planning tenu, transparence totale sur l'avancement.",
  },
];

export const chiffres = [
  { valeur: "25+ ans", libelle: "D'expérience de nos équipes" },
  { valeur: "2", libelle: "Territoires : France et Guadeloupe" },
  { valeur: "Tous", libelle: "Corps d'état pilotés en interne" },
];

export const methode = [
  { etape: "01", titre: "Visite", texte: "Rendez-vous sur site, expression de vos besoins, relevé." },
  { etape: "02", titre: "Devis", texte: "Chiffrage détaillé par lot, métier par métier, en toute transparence, puis signature." },
  { etape: "03", titre: "Planning", texte: "Calendrier d'enchaînement des tâches et date de réception finale fixée." },
  { etape: "04", titre: "Chantier suivi", texte: "Un interlocuteur unique disponible, des points d'avancement documentés et réguliers." },
  { etape: "05", titre: "Réception", texte: "Entreprise assurée, garanties légales appliquées, un référent tout au long du chantier." },
];

export const realisationsPhares = [
  {
    image: gendarmerieApresSurvilliersAsset,
    alt: "Entrée de la gendarmerie nationale de Survilliers après travaux, drapeau français et façade marquée Gendarmerie nationale",
    cible: "Marché public",
    projet: "Gendarmerie nationale : antenne de télécommunications, gros œuvre, ravalement",
  },
  {
    image: airFranceCargoAsset,
    alt: "Parking d'Air France-Cargo après installation des bornes de recharge électrique",
    cible: "Entreprise",
    projet: "Air France-Cargo : parking, installation de bornes de recharge électrique",
  },
  {
    image: clotureAsset,
    alt: "Pavillon livré, façade et clôture rénovées",
    cible: "Particulier",
    projet: "Pavillon construit tous corps d'état",
  },
];

export const projetsParticuliers = [
  {
    slug: "salle-de-bain",
    titre: "Salle de bain",
    texte:
      "Reprise complète de la plomberie et de l'électricité. Dépose complète, étanchéité, carrelage et appareillages.",
    labelInclus: "Rénovation",
    avantApres: { avant: sdbAvantAsset, apres: sdbApresAsset },
    inclus: ["Plomberie", "Pose des équipements", "Étanchéité, carrelage"],
  },
  {
    slug: "cuisine",
    titre: "Cuisine",
    texte:
      "De la conception à la réalisation : implantation, réseaux, revêtements, pose du mobilier et des plans de travail.",
    avantApres: { avant: cuisineAvantAsset, apres: cuisineApresAsset },
    inclus: ["Plan d'implantation", "Réseaux eau / élec / gaz", "Revêtements sols et murs", "Pose mobilier et électroménager"],
  },
  {
    slug: "sejour",
    titre: "Séjour",
    texte:
      "Ouverture de mur porteur, isolation, plâtrerie, sols et peinture pour une pièce de vie plus lumineuse.",
    inclus: ["Étude de structure en cas d'ouverture de mur", "Revêtements de sol", "Peinture"],
  },
  {
    slug: "renovation-complete",
    titre: "Rénovation complète",
    texte:
      "Tous corps d'état coordonnés par un interlocuteur unique, du diagnostic à la réception de l'appartement ou de la maison.",
    inclus: ["Diagnostic et plans", "Tous corps d'état", "Planning et suivi hebdomadaire", "Réception et garanties"],
  },
];

export const projetsConstruction = [
  {
    slug: "construction-neuve",
    titre: "Construction neuve",
    texte: "Maison individuelle du terrassement à la remise des clés, avec suivi administratif.",
    inclus: ["Fondations et gros œuvre", "Charpente et couverture", "Second œuvre complet", "Raccordements et finitions"],
  },
  {
    slug: "extension",
    titre: "Extension",
    texte: "Agrandissement maçonné ou autres ossatures, raccordé proprement à l'existant.",
    inclus: ["Dossier d'urbanisme", "Gros œuvre et toiture", "Isolation et menuiseries", "Raccord à l'existant"],
  },
  {
    slug: "terrasse",
    titre: "Terrasse",
    texte: "Terrasse bois, composite, dalle gravillonnée sur plots, avec évacuations.",
    inclus: ["Préparation du support", "Structure et plots", "Pose du platelage", "Garde-corps et finitions"],
  },
];

export const offresEntreprises = [
  {
    slug: "parc-immobilier",
    titre: "Parcs immobiliers",
    sousTitre: "Résidences, copropriétés, bailleurs",
    texte:
      "Rénovation des parties communes, ravalement, remise en état de logements entre deux locataires. Avec communication des résultats et respect des horaires.",
    points: [
      "Planning par zone d'intervention",
      "Gestion en site occupé, relations avec le voisinage",
      "Reporting régulier",
    ],
  },
  {
    slug: "locaux-professionnels",
    titre: "Locaux professionnels et commerces",
    sousTitre: "Boutiques, bureaux, entrepôts, locaux d'activité",
    texte:
      "Aménagement et rénovation de plateaux : cloisonnement, faux plafonds, sols souples, électricité et CVC. Travaux possibles en horaires décalés pour ne pas interrompre l'activité.",
    points: ["Travaux en horaires décalés", "Coordination des corps d'état", "Livraison par zones"],
  },
  {
    slug: "marches-publics",
    titre: "Marchés publics",
    sousTitre: "Collectivités, bâtiments publics",
    texte:
      "Interventions pour les collectivités et bâtiments publics, du chiffrage à la réception.",
    points: [
      "Création et remise en état de locaux",
      "Vitrerie, agencement, menuiserie",
      "Construction",
      "Rénovation",
    ],
  },
];

export const engagementsPro = [
  {
    titre: "Interlocuteur unique",
    texte: "1 référent pour l'ensemble des lots et des sites.",
  },
  {
    titre: "Pilotage multi-sites",
    texte: "Plusieurs adresses suivies en même temps.",
  },
  {
    titre: "Reporting",
    texte: "Compte-rendu d'avancement, photos et levée des réserves tracées.",
  },
  {
    titre: "Site occupé",
    texte: "Protections, propreté quotidienne et sécurité des usagers pendant les travaux.",
  },
];

export const gendarmerieSurvilliers = {
  titre: "Gendarmerie de Survilliers",
  lieu: "Survilliers (95)",
  resume:
    "Construction et aménagement complet d'une brigade de gendarmerie : gros œuvre, second œuvre, cellules sécurisées, façades et VRD, livrés en site sensible avec un seul interlocuteur.",
  chiffres: [
    { valeur: "Tous", libelle: "Corps d'état coordonnés" },
    { valeur: "Neuf", libelle: "Construction et aménagement" },
    { valeur: "ERP", libelle: "Normes sécurité et accessibilité" },
    { valeur: "VRD", libelle: "Voiries, clôtures et espaces verts" },
  ],
  lots: [
    "Gros œuvre : fondations, murs en blocs, dalles et acrotères",
    "Charpente, étanchéité de toiture et zinguerie",
    "Menuiseries extérieures, serrurerie et clôtures barreaudées",
    "Cellules de garde à vue : portes blindées, oculus, verrouillage",
    "Second œuvre : cloisons, faux plafonds, sols, peintures",
    "Électricité, éclairage de sécurité, CVC et plomberie",
    "Façades enduites et signalétique Gendarmerie Nationale",
    "VRD : enrobés, bordures, marquage, plantations",
  ],
  galerie: [
    {
      image: gendarmerieGrosOeuvreAsset,
      alt: "Gros œuvre de la gendarmerie de Survilliers en cours d'élévation",
      legende: "Élévation du gros œuvre et réservations des ouvertures.",
    },
    {
      image: gendarmerieInterieurAsset,
      alt: "Couloir des cellules de garde à vue avec portes blindées",
      legende: "Cellules de garde à vue : portes blindées et verrouillage.",
    },
    {
      image: gendarmerieEntreeAsset,
      alt: "Entrée de la gendarmerie nationale de Survilliers terminée",
      legende: "Façade d'accueil, serrurerie et signalétique posées.",
    },
    {
      image: gendarmerieVrdAsset,
      alt: "Voiries et abords de la gendarmerie de Survilliers livrés",
      legende: "Abords livrés : enrobés, bordures, marquage et espaces verts.",
    },
  ],
};
