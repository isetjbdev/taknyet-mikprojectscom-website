export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const company = {
  name: "MIK Projects",
  domain: "mikprojects.com",
  email: "contact@mikprojects.com",
  country: { fr: "Tunisie", en: "Tunisia" },
};

export type Service = {
  slug: string;
  image: string;
  imageAlt: Record<Locale, string>;
  fr: ServiceCopy;
  en: ServiceCopy;
};

export type ServiceCopy = {
  title: string;
  nav: string;
  summary: string;
  lead: string;
  sections: { heading: string; body: string }[];
  outcomes: string[];
};

export const services: Service[] = [
  {
    slug: "conseil-douanier",
    image: "/images/customs-advisory.jpg",
    imageAlt: {
      fr: "Dossier douanier et codes tarifaires sur un bureau à Tunis",
      en: "Customs file and tariff codes on a desk in Tunis",
    },
    fr: {
      title: "Conseil douanier et analyse réglementaire",
      nav: "Conseil douanier",
      summary:
        "Lecture du régime applicable, classement tarifaire et choix du circuit douanier avant que la marchandise ne bloque au port.",
      lead: "Une opération peut être conforme sur le papier et pourtant mal cadrée : mauvais code SH, origine mal documentée, régime suspensif mal choisi, ou engagement de garantie disproportionné. Nous lisons le dossier avant le dépôt de la déclaration, et nous le relisons quand l’administration a déjà une lecture différente de la vôtre.",
      sections: [
        {
          heading: "Ce que nous examinons",
          body: "Nomenclature, origine, valeur en douane, régimes économiques (admission temporaire, perfectionnement, entrepôt sous douane), contingents et mesures de prohibition ou de licence. Nous croisons la facture, le contrat de vente, l’Incoterm et le flux physique réel, pas seulement la déclaration prévue.",
        },
        {
          heading: "Comment nous travaillons",
          body: "Un premier échange fixe le périmètre : une référence produit, une filière, ou l’ensemble d’un schéma d’importation. Nous rendons un avis écrit, avec les options ouvertes, le risque résiduel de chacune, et les pièces à réunir. Quand le sujet le justifie, nous préparons la question à poser à l’administration ou le dossier de renseignement tarifaire contraignant.",
        },
        {
          heading: "Pour qui",
          body: "Importateurs industriels, distributeurs, projets d’investissement qui font entrer des équipements, et sociétés étrangères qui s’installent en Tunisie sans équipe douane interne. Nous n’intervenons pas à la place du commissionnaire en douane : nous cadrons ce qu’il doit déclarer.",
        },
      ],
      outcomes: [
        "Une position tarifaire argumentée, avec les notes explicatives utiles",
        "Le régime douanier adapté au cycle de vie de la marchandise",
        "La liste des documents manquants avant le passage en douane",
        "Un coût prévisionnel des droits, taxes et garanties",
      ],
    },
    en: {
      title: "Customs consultancy and regulatory analysis",
      nav: "Customs advice",
      summary:
        "The applicable regime, tariff classification, and customs route, settled before the goods sit at the port.",
      lead: "A shipment can look compliant and still be poorly framed: the wrong HS code, origin that the file does not support, a suspensive regime that does not match the operation, or a guarantee that is larger than the exposure. We read the file before the declaration is lodged, and again when the administration already reads it differently.",
      sections: [
        {
          heading: "What we review",
          body: "Classification, origin, customs value, economic regimes (temporary admission, inward processing, customs warehousing), quotas, and licensing or prohibition measures. We compare the invoice, the sales contract, the Incoterm, and the physical flow, not only the declaration someone intends to file.",
        },
        {
          heading: "How the work runs",
          body: "A first call sets the scope: one product line, a whole category, or an import scheme. You receive a written opinion with the open options, the residual risk of each, and the documents still missing. Where it helps, we draft the question for the administration or the file for a binding tariff information.",
        },
        {
          heading: "Who it is for",
          body: "Industrial importers, distributors, investment projects bringing in equipment, and foreign companies setting up in Tunisia without an in-house customs team. We do not replace the customs broker. We define what the broker should declare.",
        },
      ],
      outcomes: [
        "A reasoned tariff position, with the explanatory notes that support it",
        "A customs regime that matches how the goods will actually be used",
        "The list of missing documents before clearance",
        "A forecast of duties, taxes, and guarantees",
      ],
    },
  },
  {
    slug: "litiges-douaniers",
    image: "/images/customs-dispute.jpg",
    imageAlt: {
      fr: "Examen d’un dossier de contentieux douanier",
      en: "Review of a customs dispute file",
    },
    fr: {
      title: "Assistance dans les litiges douaniers",
      nav: "Litiges douaniers",
      summary:
        "Reconstitution du dossier, réponse à un redressement, et accompagnement jusqu’à la décision ou la transaction.",
      lead: "Un litige douanier se gagne rarement le jour de la notification. Il se prépare dans la chronologie : ce qui a été déclaré, ce que les pièces prouvent, ce que l’administration retient, et le délai qui court. Nous remettons le dossier en ordre et nous écrivons la réponse que le service peut instruire.",
      sections: [
        {
          heading: "Situations fréquentes",
          body: "Contestation de classement ou d’origine, remise en cause de la valeur transactionnelle, régularisation d’un régime économique non apuré, marchandise retenue, ou amende liée à une déclaration inexacte. Nous distinguons ce qui est discutable de ce qu’il vaut mieux régulariser vite.",
        },
        {
          heading: "Ce que nous produisons",
          body: "Une note de faits, la pièce qui manque, et un projet de réponse ou de recours. Nous participons aux échanges avec le commissionnaire et, si vous le souhaitez, aux rendez-vous avec le service. Nous ne promettons pas l’annulation d’un redressement : nous rendons la position défendable et chiffrée.",
        },
        {
          heading: "Après la décision",
          body: "Si la voie contentieuse n’est pas la bonne, nous chiffrons une sortie pragmatique : apurement, transaction, ou réorganisation du flux pour que le même écart ne se reproduise pas sur les déclarations suivantes.",
        },
      ],
      outcomes: [
        "Une chronologie fiable du litige et des délais",
        "Une réponse écrite, sourcée, prête à déposer",
        "Un chiffrage de l’enjeu et des scénarios de sortie",
        "Les corrections de processus pour les opérations suivantes",
      ],
    },
    en: {
      title: "Support in customs disputes",
      nav: "Customs disputes",
      summary:
        "Rebuilding the file, answering a reassessment, and staying with the case through the decision or a settlement.",
      lead: "A customs dispute is rarely won on the day the notice arrives. It is won in the timeline: what was declared, what the papers prove, what the administration is holding, and which deadline is running. We put the file back in order and write a reply the service can actually examine.",
      sections: [
        {
          heading: "Typical cases",
          body: "Challenges to classification or origin, a customs value that is disputed, an economic regime that was never discharged, goods that are held, or a penalty tied to an inaccurate declaration. We separate what is worth arguing from what should be corrected quickly.",
        },
        {
          heading: "What you receive",
          body: "A note of facts, the missing evidence, and a draft reply or appeal. We work with your broker and, if you want us there, in meetings with the service. We do not promise that a reassessment will be cancelled. We make the position defensible and quantified.",
        },
        {
          heading: "After the decision",
          body: "When litigation is the wrong path, we price a practical exit: discharge, a settlement, or a change in the flow so the same gap does not appear on the next declarations.",
        },
      ],
      outcomes: [
        "A reliable timeline of the dispute and its deadlines",
        "A sourced written reply, ready to file",
        "A figure for the exposure and the exit options",
        "Process corrections for the shipments that follow",
      ],
    },
  },
  {
    slug: "audit-logistique",
    image: "/images/logistics-audit.jpg",
    imageAlt: {
      fr: "Audit des flux dans une allée d’entrepôt",
      en: "Flow audit in a warehouse aisle",
    },
    fr: {
      title: "Audit logistique et optimisation des flux",
      nav: "Audit logistique",
      summary:
        "Mesure du flux réel, des attentes et des reprises, puis un plan court pour réduire le coût sans ajouter un entrepôt.",
      lead: "La plupart des entrepôts que nous visitons ne manquent pas de surface. Ils manquent de rythme : réception qui attend un bon, préparation qui revient sur ses pas, stock de sécurité calé sur une peur plutôt que sur une demande. L’audit sert à voir le flux tel qu’il est, pas tel que l’organigramme le décrit.",
      sections: [
        {
          heading: "Sur le terrain",
          body: "Nous passons du temps au quai, en préparation et à l’inventaire. Nous relevons les temps d’attente, les ruptures, les litiges transporteur et les écarts de stock. Les chiffres viennent de vos outils quand ils existent, et d’un échantillon observé quand ils n’existent pas.",
        },
        {
          heading: "Ce que le rapport contient",
          body: "Une carte du flux, trois à cinq irritants chiffrés, et des actions classées par effort. Certaines tiennent en une réorganisation d’allée ou d’un créneau de réception. D’autres supposent un changement de prestataire ou d’outil, que nous isolons pour ne pas tout mélanger.",
        },
        {
          heading: "Après l’audit",
          body: "Nous pouvons rester pour la mise en œuvre : choix du prestataire, recette d’un nouvel emplacement de stock, ou simple suivi à trente et soixante jours. L’audit n’est pas une fin en soi s’il ne change pas une file d’attente.",
        },
      ],
      outcomes: [
        "Une carte du flux, de la réception à l’expédition",
        "Les pertes de temps et les écarts de stock chiffrés",
        "Un plan d’actions trié par effort et par effet",
        "Un point de suivi après mise en œuvre, si vous le souhaitez",
      ],
    },
    en: {
      title: "Logistics audit and flow optimisation",
      nav: "Logistics audit",
      summary:
        "The real flow, the waiting, and the rework, then a short plan that cuts cost without renting another building.",
      lead: "Most warehouses we walk do not lack floor space. They lack rhythm: inbound waiting for a document, picking that retraces its steps, safety stock set by anxiety rather than demand. The audit is there to see the flow as it runs, not as the organisation chart describes it.",
      sections: [
        {
          heading: "On the floor",
          body: "We spend time on the dock, in picking, and at inventory. We record waiting, stock-outs, carrier claims, and inventory gaps. Figures come from your systems when they exist, and from a watched sample when they do not.",
        },
        {
          heading: "What the report holds",
          body: "A map of the flow, three to five quantified irritants, and actions ranked by effort. Some are an aisle or a receiving window. Others need a new provider or a new tool, and we keep those separate so they are not mixed into everything else.",
        },
        {
          heading: "After the audit",
          body: "We can stay for the implementation: choosing a provider, proving a new stock location, or a check at thirty and sixty days. An audit is unfinished if a queue is still standing where it was.",
        },
      ],
      outcomes: [
        "A flow map from receiving to dispatch",
        "Waiting time and inventory gaps in figures",
        "An action list ranked by effort and effect",
        "A follow-up after implementation, if you want it",
      ],
    },
  },
  {
    slug: "transport-stockage-distribution",
    image: "/images/transport.jpg",
    imageAlt: {
      fr: "Poids lourd quittant une zone industrielle au lever du jour",
      en: "A freight truck leaving an industrial zone at dawn",
    },
    fr: {
      title: "Conseil en transport, stockage et distribution",
      nav: "Transport et distribution",
      summary:
        "Le bon maillon entre l’usine, l’entrepôt et le client, avec un coût de bout en bout plutôt qu’un tarif de transport isolé.",
      lead: "Choisir un transporteur sur le seul prix du kilomètre déplace souvent la facture : attente au quai, casse, retour à vide, ou un entrepôt trop loin du client. Nous regardons la chaîne entière, du passage portuaire ou usine jusqu’à la livraison finale en Tunisie et, quand le flux l’exige, vers l’export.",
      sections: [
        {
          heading: "Transport",
          body: "Routier national, pré- et post-acheminement portuaire, groupage. Nous comparons les offres sur le délai réel, les assurances, les pénalités et la capacité en pointe, pas seulement sur la grille. Pour l’international, nous vérifions que l’Incoterm colle à qui tient le risque et qui paie le séjour.",
        },
        {
          heading: "Stockage",
          body: "Température, hauteur, sol, gardiennage, accès poids lourds, et proximité du port de Radès, de Sfax ou de votre bassin de clients. Un entrepôt bon marché qui ajoute une demi-journée de traction n’est pas le moins cher.",
        },
        {
          heading: "Distribution",
          body: "Fréquence de tournée, seuil de commande, qui prépare et qui livre. Nous aidons à décider ce qui reste en propre et ce qui part chez un prestataire, avec un contrat qui dit ce qui se passe quand le volume bouge.",
        },
      ],
      outcomes: [
        "Un coût complet par commande ou par tonne, pas un tarif isolé",
        "Une short-list de transporteurs et d’entrepôts comparables",
        "Les clauses à tenir dans le contrat de prestation",
        "Un schéma de distribution tenu par la demande réelle",
      ],
    },
    en: {
      title: "Advice on transport, storage, and distribution",
      nav: "Transport and distribution",
      summary:
        "The right link between plant, warehouse, and customer, priced end to end rather than as a standalone haulage rate.",
      lead: "Picking a carrier on the kilometre rate alone often moves the bill: dock waiting, damage, empty returns, or a warehouse too far from the customer. We look at the whole chain, from the port or the plant to final delivery in Tunisia and, when the flow requires it, outbound export.",
      sections: [
        {
          heading: "Transport",
          body: "Domestic road, port pre- and on-carriage, groupage. We compare offers on real lead time, insurance, penalties, and peak capacity, not only on the tariff card. For cross-border moves we check that the Incoterm matches who holds the risk and who pays for dwell.",
        },
        {
          heading: "Storage",
          body: "Temperature, height, floor loading, security, truck access, and distance to Radès, Sfax, or your customer base. A cheap warehouse that adds half a day of haulage is not the cheap option.",
        },
        {
          heading: "Distribution",
          body: "Delivery frequency, order threshold, who picks and who delivers. We help decide what stays in-house and what goes to a provider, with a contract that says what happens when volume moves.",
        },
      ],
      outcomes: [
        "A full cost per order or per tonne, not an isolated rate",
        "A shortlist of carriers and warehouses that can be compared",
        "The clauses worth holding in the service contract",
        "A distribution pattern set by real demand",
      ],
    },
  },
  {
    slug: "recherche-entrepots",
    image: "/images/warehouse.jpg",
    imageAlt: {
      fr: "Entrepôt moderne et quais de chargement près de Tunis",
      en: "A modern warehouse and loading docks near Tunis",
    },
    fr: {
      title: "Recherche et location d’entrepôts",
      nav: "Recherche d’entrepôts",
      summary:
        "Un local qui correspond au flux, au régime douanier et au bail, visité avant la signature.",
      lead: "La recherche d’entrepôt en Tunisie se fait encore beaucoup par relation et par annonce incomplète. La surface affichée ne dit pas la hauteur utile, la charge au sol, l’état des quais, ni si le site peut accueillir un stock sous douane. Nous cherchons, nous visitons, et nous comparons sur la même grille.",
      sections: [
        {
          heading: "Le cahier des charges",
          body: "Volume, rotation, température, produits réglementés, besoin de bureaux, et horizon du bail. Nous écartons tôt les sites qui ne passeront pas un contrôle d’accès poids lourds ou une exigence d’assurance.",
        },
        {
          heading: "Visites et négociation",
          body: "Nous visitons avec vous ou pour vous, relevons les réserves, et préparons les points de négociation : loyer, charges, travaux à la charge de qui, franchise, et conditions de sortie. Un entrepôt sous douane ou un site tiers ajoute des contraintes d’agrément que nous vérifions avant la promesse.",
        },
        {
          heading: "Mise à disposition",
          body: "Entre la signature et le premier carton, il reste les travaux, le transfert de stock et la bascule des transporteurs. Nous pouvons coordonner cette fenêtre pour que la location ne commence pas sur un bâtiment encore inutilisable.",
        },
      ],
      outcomes: [
        "Un cahier des charges tenu en une page",
        "Des sites visités, notés sur la même grille",
        "Les points de bail à négocier avant signature",
        "Un calendrier de prise de possession",
      ],
    },
    en: {
      title: "Warehouse search and leasing",
      nav: "Warehouse search",
      summary:
        "A building that fits the flow, the customs regime, and the lease, seen before anyone signs.",
      lead: "Warehouse search in Tunisia still runs largely on relationships and thin listings. The advertised area does not state clear height, floor loading, dock condition, or whether the site can hold goods under customs control. We search, we visit, and we compare on one grid.",
      sections: [
        {
          heading: "The brief",
          body: "Volume, turns, temperature, regulated goods, office need, and lease horizon. We drop early the sites that will fail a truck-access test or an insurance requirement.",
        },
        {
          heading: "Visits and negotiation",
          body: "We walk the sites with you or for you, record the reservations, and prepare the negotiation: rent, charges, who pays for works, a rent-free period, and exit terms. A customs warehouse or a third-party site adds approval constraints we check before any commitment.",
        },
        {
          heading: "Taking possession",
          body: "Between signature and the first carton there are still works, a stock move, and a switch of carriers. We can run that window so the lease does not start on a building you cannot yet use.",
        },
      ],
      outcomes: [
        "A one-page brief",
        "Sites visited and scored on the same grid",
        "Lease points to settle before signature",
        "A possession calendar",
      ],
    },
  },
  {
    slug: "organisation-stocks",
    image: "/images/inventory.jpg",
    imageAlt: {
      fr: "Préparation et contrôle des stocks dans un entrepôt rangé",
      en: "Inventory control in an orderly warehouse",
    },
    fr: {
      title: "Organisation du stockage et des stocks",
      nav: "Organisation des stocks",
      summary:
        "Adresses, règles de rangement et inventaires qui tiennent, pour que le stock informatique rejoigne le stock physique.",
      lead: "Un stock juste n’est pas d’abord un logiciel. C’est une adresse par emplacement, une règle pour ce qui entre, et quelqu’un qui compte quand le système et l’allée divergent. Nous posons ces règles dans l’entrepôt que vous avez déjà, avant d’envisager un outil plus lourd.",
      sections: [
        {
          heading: "Implantation",
          body: "Zonage réception, quarantaine, disponible, préparation et expédition. Les références rapides restent près du quai de départ. Les produits incompatibles ou réglementés sont isolés. Nous dimensionnons les allées pour le matériel que vous utilisez vraiment.",
        },
        {
          heading: "Règles de gestion",
          body: "FIFO ou FEFO selon le produit, seuil de réapprovisionnement, qui a le droit d’ajuster un stock, et comment une casse est enregistrée le jour même. Nous écrivons des consignes courtes, utilisables par une équipe de quai, pas un manuel de quarante pages.",
        },
        {
          heading: "Inventaire",
          body: "Inventaire tournant plutôt qu’un arrêt annuel subi. Nous définissons le rythme, l’échantillon, et le traitement de l’écart. L’objectif est un stock que la finance et l’entrepôt peuvent citer sans se contredire.",
        },
      ],
      outcomes: [
        "Un plan d’implantation et des adresses d’emplacement",
        "Des règles de réception, de rangement et d’ajustement",
        "Un inventaire tournant tenable par l’équipe en place",
        "Moins d’écarts entre le système et l’allée",
      ],
    },
    en: {
      title: "Storage and inventory organisation",
      nav: "Inventory organisation",
      summary:
        "Locations, put-away rules, and counts that hold, so the system stock and the physical stock describe the same building.",
      lead: "An accurate stock is not a software product first. It is an address for each location, a rule for what comes in, and someone who counts when the system and the aisle disagree. We set those rules in the warehouse you already have, before anyone buys a heavier tool.",
      sections: [
        {
          heading: "Layout",
          body: "Zones for receiving, quarantine, available stock, picking, and dispatch. Fast movers stay near the outbound dock. Incompatible or regulated goods are isolated. Aisles are sized for the equipment you actually run.",
        },
        {
          heading: "Operating rules",
          body: "FIFO or FEFO by product, reorder point, who may adjust a balance, and how damage is recorded the same day. The instructions are short enough for a dock team, not a forty-page manual.",
        },
        {
          heading: "Counting",
          body: "Cycle counts rather than one painful annual shutdown. We set the rhythm, the sample, and what happens to a variance. The aim is a stock figure that finance and the warehouse can both say out loud.",
        },
      ],
      outcomes: [
        "A layout and location addresses",
        "Rules for receiving, put-away, and adjustments",
        "A cycle count the current team can keep",
        "Fewer gaps between the system and the aisle",
      ],
    },
  },
  {
    slug: "logiciels-logistiques",
    image: "/images/software.jpg",
    imageAlt: {
      fr: "Poste de supervision d’entrepôt avec un plan des zones",
      en: "A warehouse supervision desk with a zone map",
    },
    fr: {
      title: "Sélection et intégration de logiciels logistiques",
      nav: "Logiciels logistiques",
      summary:
        "Choisir un WMS ou un outil de gestion des stocks qui sert l’entrepôt, puis le faire tenir avec l’existant.",
      lead: "L’outil est souvent acheté pour la démo, puis abandonné parce que les adresses n’existaient pas, les codes articles étaient doubles, ou personne n’avait le temps de la recette. Nous commençons par ce que l’équipe fait déjà à la main, et nous ne recommandons un logiciel que s’il retire une tâche réelle.",
      sections: [
        {
          heading: "Cadrage",
          body: "Réception, emplacement, préparation, expédition, inventaire, et lien avec la facturation ou l’ERP. Nous écrivons les cas d’usage prioritaires et ceux qui peuvent attendre. Un tableur bien tenu bat un WMS déployé à moitié.",
        },
        {
          heading: "Sélection",
          body: "Trois éditeurs au plus, une grille commune, une démonstration sur vos données et pas sur le jeu de l’éditeur. Nous regardons la langue, le support en Tunisie ou à distance, le coût des licences et des terminaux, et la sortie des données si vous changez plus tard.",
        },
        {
          heading: "Intégration",
          body: "Reprise des articles et des stocks, paramétrage des emplacements, formation du quai, et une période de double suivi courte. Nous restons jusqu’à ce qu’une journée ordinaire passe dans l’outil sans retour au cahier.",
        },
      ],
      outcomes: [
        "Les cas d’usage qui justifient un outil, et ceux qui ne le justifient pas",
        "Une comparaison courte d’éditeurs sur vos données",
        "Un plan de reprise et de recette",
        "Une mise en service tenue par l’équipe d’entrepôt",
      ],
    },
    en: {
      title: "Selection and integration of logistics software",
      nav: "Logistics software",
      summary:
        "Choose a WMS or an inventory tool that the warehouse will actually use, then make it hold with what you already run.",
      lead: "The tool is often bought for the demo and dropped because locations did not exist, item codes were duplicated, or nobody had time for acceptance. We start from what the team already does by hand, and we recommend software only when it removes a real task.",
      sections: [
        {
          heading: "Scope",
          body: "Receiving, locations, picking, dispatch, counting, and the link to invoicing or the ERP. We write the use cases that matter now and the ones that can wait. A disciplined spreadsheet beats a WMS that is half deployed.",
        },
        {
          heading: "Selection",
          body: "Three vendors at most, one grid, a demonstration on your data rather than the vendor’s sample. We look at language, support in Tunisia or remotely, licence and device cost, and whether you can leave with your data later.",
        },
        {
          heading: "Integration",
          body: "Item and stock migration, location setup, dock training, and a short period of parallel running. We stay until an ordinary day runs in the tool without falling back to the notebook.",
        },
      ],
      outcomes: [
        "The use cases that justify a tool, and those that do not",
        "A short vendor comparison on your data",
        "A migration and acceptance plan",
        "A go-live carried by the warehouse team",
      ],
    },
  },
  {
    slug: "solutions-cles-en-main",
    image: "/images/turnkey.jpg",
    imageAlt: {
      fr: "Table de coordination d’un projet d’entrepôt",
      en: "Coordination table for a warehouse project",
    },
    fr: {
      title: "Solutions clés en main",
      nav: "Clé en main",
      summary:
        "Un seul interlocuteur pour articuler douane, bâtiment, exploitation et outil, du besoin jusqu’à la mise en service.",
      lead: "Un projet logistique se fragmente vite : le bailleur, le douanier, l’intégrateur, le transporteur, et personne qui tient le calendrier. Nous coordonnons ces métiers sans nous substituer à chacun. Vous gardez un point de contact, un planning, et une décision quand deux prestataires se renvoient la balle.",
      sections: [
        {
          heading: "Le périmètre",
          body: "Installation d’une plateforme, déménagement d’entrepôt, mise sous régime douanier d’un stock, ou lancement d’une distribution. Nous écrivons ce qui est dedans et ce qui reste chez vous : les achats, les recrutements, la signature des baux.",
        },
        {
          heading: "La coordination",
          body: "Planning, réunions courtes, liste des décisions ouvertes, et relance des prestataires. Les sujets douaniers, immobiliers et numériques sont traités dans le même fil, pour qu’un agrément n’arrive pas trois mois après les travaux.",
        },
        {
          heading: "La mise en service",
          body: "Une journée type est jouée avant le basculement : réception, rangement, préparation, expédition, et le cas douanier s’il y en a un. Nous ne déclarons pas le projet terminé le jour de la remise des clés.",
        },
      ],
      outcomes: [
        "Un périmètre écrit et un interlocuteur unique",
        "Un planning partagé entre les prestataires",
        "Les décisions ouvertes visibles, pas dispersées dans les mails",
        "Une répétition de la journée type avant bascule",
      ],
    },
    en: {
      title: "Turnkey solutions",
      nav: "Turnkey",
      summary:
        "One counterpart to hold customs, the building, operations, and the tool together, from the need through go-live.",
      lead: "A logistics project fragments quickly: the landlord, the customs adviser, the integrator, the carrier, and nobody holding the calendar. We coordinate those trades without replacing each of them. You keep one contact, one schedule, and a decision when two providers point at each other.",
      sections: [
        {
          heading: "Scope",
          body: "Opening a platform, moving a warehouse, placing stock under a customs regime, or starting a distribution network. We write what sits inside the mandate and what stays with you: purchasing, hiring, signing the lease.",
        },
        {
          heading: "Coordination",
          body: "A schedule, short meetings, a list of open decisions, and follow-up with providers. Customs, property, and systems stay on the same thread, so an approval does not land three months after the works.",
        },
        {
          heading: "Go-live",
          body: "An ordinary day is rehearsed before the switch: receiving, put-away, picking, dispatch, and the customs case if there is one. We do not call the project finished on the day the keys are handed over.",
        },
      ],
      outcomes: [
        "A written scope and a single point of contact",
        "A schedule shared across providers",
        "Open decisions visible, not scattered in email",
        "A rehearsal of an ordinary day before the switch",
      ],
    },
  },
  {
    slug: "etudes-faisabilite",
    image: "/images/feasibility.jpg",
    imageAlt: {
      fr: "Étude de faisabilité autour de plans de site",
      en: "A feasibility study around site plans",
    },
    fr: {
      title: "Études de faisabilité et plans de mise en œuvre",
      nav: "Études de faisabilité",
      summary:
        "Dire tôt si le projet tient, à quel coût, et dans quel ordre le lancer, avant d’engager le bail ou les travaux.",
      lead: "Une faisabilité n’est pas un dossier épais pour rassurer un comité. C’est une réponse : le projet tient, il tient à certaines conditions, ou il ne tient pas dans le délai et le budget annoncés. Nous préférons cette réponse avant la signature.",
      sections: [
        {
          heading: "Ce qui est testé",
          body: "Le volume et sa saisonnalité, le site, le régime douanier, les autorisations, le besoin en personnel, et l’investissement de départ. Nous utilisons vos chiffres quand ils existent et des hypothèses écrites, donc contestables, quand ils n’existent pas.",
        },
        {
          heading: "Le livrable",
          body: "Quelques scénarios, pas vingt. Pour chacun : coût d’installation, coût d’exploitation, délai, et le point qui peut faire tomber le scénario. La recommandation tient en quelques pages, les annexes restent derrière pour qui veut le détail.",
        },
        {
          heading: "Le plan de mise en œuvre",
          body: "Si le scénario est retenu, nous le déroulons en jalons : études, contrat, travaux, agréments, recrutement, bascule. Chaque jalon a un responsable, chez vous ou chez un prestataire. L’étude peut s’arrêter là, ou devenir la mission de coordination.",
        },
      ],
      outcomes: [
        "Une réponse claire sur la tenue du projet",
        "Deux ou trois scénarios chiffrés",
        "Les conditions qui font échouer chacun",
        "Un plan de jalons si vous décidez de lancer",
      ],
    },
    en: {
      title: "Feasibility studies and implementation plans",
      nav: "Feasibility studies",
      summary:
        "Say early whether the project holds, at what cost, and in which order to start it, before the lease or the works are committed.",
      lead: "A feasibility study is not a thick file meant to comfort a committee. It is an answer: the project holds, it holds on certain conditions, or it does not hold inside the time and budget that were announced. We would rather give that answer before signature.",
      sections: [
        {
          heading: "What is tested",
          body: "Volume and its seasonality, the site, the customs regime, permits, staffing, and the opening investment. We use your figures when they exist and written, therefore arguable, assumptions when they do not.",
        },
        {
          heading: "The deliverable",
          body: "A few scenarios, not twenty. For each: setup cost, operating cost, time, and the point that can bring the scenario down. The recommendation is a few pages. The annexes stay behind for anyone who wants the detail.",
        },
        {
          heading: "The implementation plan",
          body: "If a scenario is chosen, we unfold it into milestones: studies, contract, works, approvals, hiring, switch-over. Each milestone has an owner, on your side or a provider’s. The study can stop there, or become the coordination mandate.",
        },
      ],
      outcomes: [
        "A plain answer on whether the project holds",
        "Two or three costed scenarios",
        "The conditions that would make each one fail",
        "A milestone plan if you decide to proceed",
      ],
    },
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

const ui = {
  fr: {
    localeName: "Français",
    otherLocale: "en" as Locale,
    otherLocaleLabel: "English",
    navServices: "Services",
    navApproach: "Approche",
    navContact: "Contact",
    eyebrow: "Conseil douanier et logistique · Tunisie",
    heroTitle: "Un seul interlocuteur pour la douane, l’entrepôt et la mise en œuvre.",
    heroText:
      "MIK Projects accompagne les entreprises tunisiennes et internationales sur les dossiers douaniers complexes, l’organisation des flux et les projets d’entrepôt. L’intervention est indépendante, écrite, et limitée à ce que le dossier demande.",
    heroPrimary: "Décrire un dossier",
    heroSecondary: "Voir les services",
    heroNote: "Basés en Tunisie. Missions ponctuelles ou coordination de projet.",
    servicesKicker: "Neuf manières d’intervenir",
    servicesTitle: "Du classement tarifaire à l’ouverture d’un entrepôt.",
    servicesText:
      "Chaque mission commence par le même geste : comprendre l’opération réelle, puis ne traiter que le maillon qui bloque.",
    allServices: "Tous les services",
    approachKicker: "Approche",
    approachTitle: "Indépendant du commissionnaire, du bailleur et de l’éditeur.",
    approachBody:
      "Nous ne vendons ni le transport, ni le bail, ni la licence logicielle. L’avis peut donc écarter une option qui arrangerait un prestataire. Vous gardez les contrats. Nous tenons l’analyse, la coordination, et le calendrier quand plusieurs métiers doivent avancer ensemble.",
    points: [
      {
        title: "Écrit",
        text: "Un avis, une comparaison ou un planning. Pas une recommandation qui ne vit que dans une réunion.",
      },
      {
        title: "Borné",
        text: "Le périmètre est fixé au départ. Une question tarifaire ne devient pas un projet immobilier sans que vous le demandiez.",
      },
      {
        title: "Sur place",
        text: "Les dossiers douaniers se lisent à Tunis. Les entrepôts se jugent en marchant dans l’allée, pas sur une brochure.",
      },
    ],
    contactKicker: "Contact",
    contactTitle: "Décrivez l’opération, pas encore le budget.",
    contactText:
      "Quelques lignes suffisent : la marchandise, le blocage, ou le projet d’entrepôt. Nous répondons pour dire si le sujet est de notre ressort et comment une mission pourrait commencer.",
    contactAside:
      "Tunisie. Écrivez à contact@mikprojects.com ou utilisez le formulaire. Le téléphone est communiqué au démarrage d’une mission.",
    outcomes: "À l’issue de la mission",
    backServices: "Tous les services",
    otherServices: "Les autres services",
    discuss: "En parler",
    formName: "Nom",
    formCompany: "Société",
    formEmail: "E-mail",
    formMessage: "Votre situation",
    formMessageHint:
      "Marchandise, lieu, délai, et ce qui bloque aujourd’hui.",
    formSubmit: "Envoyer",
    formSending: "Envoi…",
    formSuccessTitle: "Message reçu.",
    formSuccess:
      "Nous revenons vers vous à l’adresse indiquée. Si le sujet est urgent, écrivez aussi à contact@mikprojects.com.",
    formAnother: "Envoyer un autre message",
    errorName: "Indiquez votre nom.",
    errorEmail: "Indiquez un e-mail valide.",
    errorMessage: "Décrivez la situation en quelques lignes.",
    footerLine: "Conseil douanier, logistique et projets clés en main.",
    siteLabel: "Site",
    emailLabel: "E-mail",
    countryLabel: "Pays",
  },
  en: {
    localeName: "English",
    otherLocale: "fr" as Locale,
    otherLocaleLabel: "Français",
    navServices: "Services",
    navApproach: "Approach",
    navContact: "Contact",
    eyebrow: "Customs and logistics consultancy · Tunisia",
    heroTitle: "One counterpart for customs, the warehouse, and the build.",
    heroText:
      "MIK Projects works with Tunisian and international companies on complex customs files, the organisation of flows, and warehouse projects. The work is independent, written, and limited to what the file actually needs.",
    heroPrimary: "Describe a file",
    heroSecondary: "See the services",
    heroNote: "Based in Tunisia. Single assignments or project coordination.",
    servicesKicker: "Nine ways to step in",
    servicesTitle: "From a tariff heading to the opening of a warehouse.",
    servicesText:
      "Every assignment starts the same way: understand the real operation, then work only on the link that is stuck.",
    allServices: "All services",
    approachKicker: "Approach",
    approachTitle: "Independent of the broker, the landlord, and the vendor.",
    approachBody:
      "We do not sell the transport, the lease, or the software licence. The advice can therefore set aside an option that would suit a provider. You keep the contracts. We hold the analysis, the coordination, and the calendar when several trades have to move together.",
    points: [
      {
        title: "Written",
        text: "An opinion, a comparison, or a schedule. Not a recommendation that only exists inside a meeting.",
      },
      {
        title: "Bounded",
        text: "The scope is set at the start. A tariff question does not become a property project unless you ask for that.",
      },
      {
        title: "On the ground",
        text: "Customs files are read in Tunis. Warehouses are judged by walking the aisle, not from a brochure.",
      },
    ],
    contactKicker: "Contact",
    contactTitle: "Describe the operation before the budget.",
    contactText:
      "A few lines are enough: the goods, the blockage, or the warehouse project. We reply to say whether it sits with us and how an assignment could start.",
    contactAside:
      "Tunisia. Write to contact@mikprojects.com or use the form. A phone number is shared when an assignment starts.",
    outcomes: "At the end of the assignment",
    backServices: "All services",
    otherServices: "Other services",
    discuss: "Discuss this",
    formName: "Name",
    formCompany: "Company",
    formEmail: "Email",
    formMessage: "Your situation",
    formMessageHint: "Goods, place, timing, and what is stuck today.",
    formSubmit: "Send",
    formSending: "Sending…",
    formSuccessTitle: "Message received.",
    formSuccess:
      "We will reply to the address you gave. If the matter is urgent, also write to contact@mikprojects.com.",
    formAnother: "Send another message",
    errorName: "Enter your name.",
    errorEmail: "Enter a valid email.",
    errorMessage: "Describe the situation in a few lines.",
    footerLine: "Customs, logistics, and turnkey projects.",
    siteLabel: "Website",
    emailLabel: "Email",
    countryLabel: "Country",
  },
} as const;

export function copy(locale: Locale) {
  return ui[locale];
}

export function serviceCopy(service: Service, locale: Locale) {
  return service[locale];
}
