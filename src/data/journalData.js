// ============================================================================
// JOURNAL - CARNETS DE TERRAIN, PROJETS & GUIDES PRATIQUES
// Pour ajouter un nouvel article, ajoutez simplement un objet en haut du tableau.
// ============================================================================

export const JOURNAL_CATEGORIES = [
  { id: 'tous', label: 'Tous' },
  { id: 'terrain', label: 'Sur le terrain' },
  { id: 'produits', label: 'Produits & Guides' },
  { id: 'restauration', label: 'Restauration & POS' },
  { id: 'parcours', label: 'Parcours' },
];

export const journalArticles = [
  {
    slug: 'mon-histoire-de-la-chimie-a-lead-technique-informatique',
    category: 'parcours',
    categoryLabel: 'Parcours',
    date: '2026',
    readTime: '5 min',
    title: 'Mon histoire : de la chimie à Lead Technique, comment l’informatique est devenue ma vocation',
    excerpt:
      'Du dépannage de téléphones au lycée à la chimie à l’Université de Lomé, puis à FORMATEC et au pilotage de plateformes comme SAMRE, FlyPoints et ZOU : retour sur mon parcours et ma vision.',
    cover: '/images/bernard-executive.jpg',
    coverPosition: 'center 20%',
    inlinePhotos: [
      {
        src: '/images/galerie/equipe-dev-2.jpg',
        alt: 'Travail collaboratif et supervision technique',
        position: 'center 18%',
      },
      {
        src: '/images/galerie/soutenance-diplome.jpg',
        alt: 'Remise du diplôme à l’Université FORMATEC',
        position: 'center 18%',
      },
    ],
    lead:
      'Je suis Sewoda Komlan Bernard. Rien ne me prédestinait au départ à devenir ingénieur logiciel et Lead Technique — si ce n’est une curiosité insatiable pour tout ce qui touche à la technologie et l’envie de résoudre des problèmes concrets.',
    sections: [
      {
        heading: 'Les débuts : le réflexe de résoudre chaque problème tech',
        paragraphs: [
          'Déjà au lycée, avant même d’envisager des études d’informatique, j’avais ce goût particulier pour la technique. Dès qu’un proche avait un souci avec son téléphone ou un appareil, je prenais le temps de fouiller, comprendre et trouver la solution rapidement.',
          'Après mon Baccalauréat série scientifique au Togo, j’ai naturellement rejoint le campus universitaire. À ce moment-là, je me suis orienté vers la chimie à l’Université de Lomé, fasciné par la compréhension des corps, de leurs interactions et du fonctionnement du corps humain.',
        ],
      },
      {
        heading: 'Le déclic du code et le courage de me réorienter',
        paragraphs: [
          'En première année de chimie, j’ai validé plusieurs crédits, mais je sentais au fond de moi que ce n’était pas ma véritable voie. En parallèle, j’avais un petit ordinateur sur lequel je bricolais sans cesse, et un grand frère qui m’initiait aux bases du web — HTML et CSS.',
          'Découvrir que l’on pouvait créer des interfaces de ses propres mains et les rendre accessibles à tous a été une révélation. J’en ai parlé à mon oncle — un grand homme qui m’a soutenu tout au long de mon cursus scolaire — pour lui expliquer que je voulais repartir à zéro en informatique. Avec son appui, j’ai intégré la première année d’informatique à l’Université FORMATEC.',
        ],
      },
      {
        heading: 'Comprendre en profondeur — et rêver d’une agriculture transformée par la tech',
        paragraphs: [
          'À l’Université FORMATEC, mon objectif n’a jamais été simplement de valider des matières. Je voulais comprendre l’architecture complète d’Internet, le fonctionnement réel des systèmes et les défis concrets rencontrés sur le terrain.',
          'Depuis ma première année, une grande vision m’anime tout particulièrement : la transformation du monde agricole par l’informatique et la robotique. J’imagine un avenir où des systèmes intelligents et des robots préparent le sol, sèment, surveillent la croissance des cultures, gèrent l’irrigation et les apports nutritifs, puis assurent la récolte, le conditionnement et la mise en valeur commerciale des produits. C’est un projet que je garde précieusement à cœur pour demain.',
        ],
      },
      {
        heading: 'VOLONTEUNIVERSITY : tout un établissement sur un serveur',
        paragraphs: [
          'Dès ma deuxième année, je me demandais pourquoi les étudiants n’avaient pas accès à leurs cours, documents, examens et diplômes directement en ligne. C’est à cette période que M. ADATE Kokou — professeur et futur membre de mon jury — m’a approché avec une idée qui rejoignait exactement mes réflexions.',
          'Je me suis lancé à fond pour bâtir une plateforme complète et robuste — véritable établissement numérique hébergé sur un serveur — qui est devenue mon sujet de soutenance :',
        ],
        bullets: [
          'Accès aux cours en ligne et échanges directs avec les enseignants.',
          'Passage d’examens en ligne avec consultation immédiate des notes.',
          'Téléchargement des relevés de notes, attestations et diplômes directement depuis la plateforme.',
        ],
      },
      {
        heading: 'Aujourd’hui chez SAMRE : superviser, transmettre et bâtir',
        paragraphs: [
          'Aujourd’hui, au sein de SAMRE, je travaille et supervise plusieurs systèmes d’envergure : la plateforme SAMRE elle-même (stages, emplois et événements), FlyPoints pour le paiement sécurisé de billets d’avion en ligne, ainsi que ZOU pour le financement de projets.',
          'FlyPoints et ZOU ont notamment été développés avec des stagiaires que j’ai encadrés de près, en gardant un œil exigeant sur l’architecture et la qualité de bout en bout, en étroite collaboration avec le responsable du département, M. Laurent Manwaba, consultant en révolution informatique. D’autres projets ambitieux sont déjà en préparation.',
        ],
      },
    ],
    callout:
      'L’informatique est ce qui va révolutionner le monde — mais comment y parvenir si on ne se donne pas à fond ? C’est cette conviction qui guide chacun de mes projets.',
    whatsappPrompt:
      "Bonjour Bernard, je viens de lire votre histoire sur votre Journal et j'aimerais échanger avec vous.",
  },
  {
    slug: 'deploiement-pos-glace-royale-foire-togo-2000-cetef',
    category: 'terrain',
    categoryLabel: 'Sur le terrain',
    date: '2025',
    readTime: '4 min',
    title: 'Déploiement du système POS multi-départements (Cuisine & Glace) chez GLACE ROYALE à la Foire Togo 2000 (CETEF)',
    excerpt:
      'Comment nous avons adapté et déployé notre système éprouvé chez CIGUSTA pour permettre à GLACE ROYALE de gérer l’affluence de la Foire Togo 2000 sans friction entre départements.',
    cover: '/images/galerie/glace-royale-stand.jpg',
    coverPosition: 'center 22%',
    inlinePhotos: [
      {
        src: '/images/galerie/config-imprimante-lan.jpg',
        alt: 'Configuration réseau local et imprimante thermique sur site',
        position: 'center 45%',
      },
      {
        src: '/images/galerie/deploiement-valide.jpg',
        alt: 'Validation du tableau de bord POS chez Glace Royale',
        position: 'center 16%',
      },
    ],
    lead:
      'Pendant la Foire Internationale de Lomé au CETEF (Togo 2000), un stand de restauration et glacier fait face à un flux intense et continu de clients. Pour GLACE ROYALE, nous avons déployé le même écosystème logiciel et réseau local déjà éprouvé chez CIGUSTA Lomé.',
    sections: [
      {
        heading: 'Le défi : gérer le rush sans désorganiser les équipes',
        paragraphs: [
          'En pleine commande, lorsqu’un client commande à la fois un plat en cuisine et une glace au comptoir, la moindre erreur de communication crée des retards, des oublis et du stress pour les équipes.',
          'L’objectif de GLACE ROYALE était clair : tout contrôler proprement, faire les comptes avec exactitude et éviter que les différents départements (cuisine, glace, caisse) ne se dérangent pendant le service.',
        ],
      },
      {
        heading: 'Un routage automatique par département (Cuisine & Glace)',
        paragraphs: [
          'Dès qu’une commande est validée à la caisse ou par un serveur, le système sépare automatiquement les articles selon leur département et envoie instantanément le ticket correspondant vers la bonne imprimante thermique.',
        ],
        bullets: [
          'Les commandes de cuisine partent directement en cuisine sans aller-retour inutile.',
          'Les commandes de glaces s’impriment immédiatement au comptoir glacier.',
          'Chaque encaissement est enregistré et réconcilié automatiquement dans la caisse centrale.',
        ],
      },
      {
        heading: 'Savoir ce qui se passe en tout temps',
        paragraphs: [
          'Grâce au tableau de bord de supervision, les responsables disposent à tout moment d’une vue précise sur les ventes réalisées, l’état de la caisse et l’activité de chaque département. Les clôtures de fin de journée deviennent rapides, fiables et sans écart.',
        ],
      },
    ],
    callout:
      'Résultat sur le terrain : zéro perturbation entre les pôles cuisine et glace en pleine affluence, des comptes carrés et un suivi continu tout au long de la foire.',
    whatsappPrompt:
      "Bonjour Bernard, j'ai lu votre article sur le déploiement POS chez GLACE ROYALE au CETEF et j'aimerais en savoir plus pour mon établissement.",
  },
  {
    slug: 'suivre-business-restauration-en-voyage-temps-reel',
    category: 'restauration',
    categoryLabel: 'Restauration & POS',
    date: '2025',
    readTime: '5 min',
    title: 'Comment garder un œil sur son business de restauration même en voyage et tout suivre en temps réel',
    excerpt:
      'Rapports de caisse fiables, suivi des ventes à distance et contrôle des opérations : comment piloter sereinement son restaurant ou glacier sans être physiquement sur place.',
    cover: '/images/galerie/cigusta-facade.jpg',
    coverPosition: 'center 42%',
    lead:
      'Beaucoup de propriétaires de restaurants, bars ou glaciers hésitent à voyager ou à s’absenter quelques jours par peur de perdre le contrôle sur la caisse, les stocks ou la qualité du service. Avec une architecture logicielle bien pensée, vous gardez une visibilité totale où que vous soyez.',
    sections: [
      {
        heading: '1. Chaque vente et chaque ticket sont tracés à la seconde',
        paragraphs: [
          'Contrairement aux carnets papier où les erreurs et omissions passent inaperçues, un système POS structuré enregistre automatiquement chaque commande, chaque annulation, chaque mode de paiement (espèces, Mobile Money, carte) et l’identité de l’opérateur.',
        ],
      },
      {
        heading: '2. Des rapports caissiers clairs et impossibles à falsifier',
        paragraphs: [
          'À la fin de chaque service ou chaque journée, le caissier génère son rapport de clôture directement depuis l’application. Vous recevez le récapitulatif structuré sans attendre un appel téléphonique approximatif.',
        ],
        bullets: [
          'Total des ventes par département (cuisine, bar, glacier, pâtisserie).',
          'Écart de caisse immédiatement détecté entre le théorique et l’encaissé.',
          'Historique des remises, annulations et dépenses journalières.',
        ],
      },
      {
        heading: '3. Suivre son établissement en temps réel depuis son téléphone',
        paragraphs: [
          'Même à l’étranger ou en déplacement professionnel, vous consultez votre tableau de bord sécurisé en temps réel : chiffre d’affaires en cours, affluence par tranche horaire, produits les plus vendus et état des stocks critiques.',
          'Vos équipes travaillent en toute autonomie sur place, et vous gardez la maîtrise complète de votre rentabilité.',
        ],
      },
    ],
    callout:
      'Un bon logiciel de restauration ne sert pas seulement à imprimer des tickets : il vous offre la tranquillité d’esprit pour développer votre entreprise, même à distance.',
    whatsappPrompt:
      "Bonjour Bernard, je souhaite mettre en place un système de gestion et de suivi en temps réel pour mon restaurant.",
  },
  {
    slug: 'payer-billet-avion-a-credit-securite-flypoints',
    category: 'produits',
    categoryLabel: 'Produits & Guides',
    date: '2025',
    readTime: '4 min',
    title: 'Comment payer ses billets d’avion à crédit sur FlyPoints en toute sécurité (et télécharger l’application)',
    excerpt:
      'Voyager sans subir le stress d’un paiement unique : découvrez le fonctionnement sécurisé de FlyPoints, l’échelonnement flexible et comment démarrer depuis l’application.',
    cover: '/images/bernard-coding.jpg',
    coverPosition: 'center 25%',
    lead:
      'Acheter un billet d’avion représente souvent une dépense importante qu’il faut régler d’un seul coup. FlyPoints a été conçu pour lever cette barrière en permettant de réserver son vol et de régler son billet de manière souple, encadrée et 100 % sécurisée.',
    sections: [
      {
        heading: 'Étape 1 : Télécharger l’application et créer son compte vérifié',
        paragraphs: [
          'Commencez par télécharger l’application FlyPoints sur votre smartphone (Android / iOS) ou accéder à la plateforme web officielle. La création du compte prend quelques minutes avec une vérification d’identité simple pour protéger vos transactions.',
        ],
      },
      {
        heading: 'Étape 2 : Rechercher son vol et choisir le paiement échelonné',
        paragraphs: [
          'Sélectionnez votre destination, vos dates de voyage et la compagnie souhaitée. Au moment du règlement, FlyPoints vous propose un plan de paiement clair et transparent, sans frais cachés, adapté à votre budget.',
        ],
        bullets: [
          'Visualisation immédiate du montant total et du calendrier des échéances.',
          'Confirmation rapide de la réservation pour bloquer votre tarif.',
          'Suivi en temps réel de vos paiements déjà effectués et du solde restant.',
        ],
      },
      {
        heading: 'Étape 3 : Une sécurité bancaire et transactionnelle sans compromis',
        paragraphs: [
          'Côté technique, chaque transaction sur FlyPoints est chiffrée (HTTPS/TLS), vérifiée côté serveur et réconciliée automatiquement avec les passerelles de paiement (Mobile Money et cartes bancaires). Vos reçus et justificatifs de paiement restent accessibles à tout moment dans votre espace personnel.',
        ],
      },
    ],
    callout:
      'Conseil pratique : réservez toujours votre billet à l’avance via l’application FlyPoints afin de profiter des meilleurs tarifs tout en étalant sereinement vos paiements.',
    appLink: {
      label: 'Ouvrir FlyPoints sur Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.compagnie.gestion_vols_app',
    },
    whatsappPrompt:
      "Bonjour Bernard, j'aimerais en savoir plus sur FlyPoints et son fonctionnement.",
  },
  {
    slug: 'obtenir-financement-projet-facilement-avec-zou',
    category: 'produits',
    categoryLabel: 'Produits & Guides',
    date: '2025',
    readTime: '4 min',
    title: 'Comment obtenir facilement un financement pour ses projets avec ZOU sans des mois de démarches',
    excerpt:
      'Fini les dossiers interminables qui dorment dans les tiroirs : comment ZOU connecte directement les porteurs de projets sérieux aux investisseurs en toute transparence.',
    cover: '/images/bernard-architecture.jpg',
    coverPosition: 'center 25%',
    lead:
      'En Afrique et particulièrement au Togo, de nombreux entrepreneurs disposent d’idées solides et rentables, mais perdent plusieurs mois dans des démarches administratives lourdes sans jamais obtenir de réponse claire. C’est exactement le problème que résout la plateforme ZOU.',
    sections: [
      {
        heading: 'Pourquoi les démarches classiques prennent trop de temps',
        paragraphs: [
          'Entre les rendez-vous multiples, les garanties inaccessibles et le manque de visibilité sur l’avancement d’un dossier, un porteur de projet peut perdre un temps précieux pendant que son opportunité de marché disparaît.',
        ],
      },
      {
        heading: 'La méthode ZOU : structurer, publier et convaincre rapidement',
        paragraphs: [
          'ZOU réunit sur un même espace numérique les entrepreneurs ambitieux et des investisseurs qui recherchent activement des projets clairs et bien présentés.',
        ],
        bullets: [
          'Présentation guidée du projet : besoin, budget, paliers de financement et impact attendu.',
          'Visibilité directe auprès d’un réseau d’investisseurs sans intermédiaires opaques.',
          'Suivi transparent des contributions, des objectifs atteints et des jalons de réalisation.',
        ],
      },
      {
        heading: 'Comment maximiser vos chances d’être financé sur ZOU',
        paragraphs: [
          'Soignez la clarté de votre besoin financier, découpez votre projet en étapes vérifiables et partagez régulièrement des preuves d’avancement. La transparence est le premier facteur de confiance pour les investisseurs.',
        ],
      },
    ],
    callout:
      'Avec ZOU, vous passez de plusieurs mois de démarches incertaines à une mise en relation directe, structurée et traçable avec des partenaires prêts à soutenir votre croissance.',
    appLink: {
      label: 'Ouvrir ZOU sur Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.revolutech.zou',
    },
    whatsappPrompt:
      "Bonjour Bernard, j'ai lu votre article sur ZOU et je veux en discuter avec vous.",
  },
  {
    slug: 'samre-stages-emplois-evenements-togo-international',
    category: 'produits',
    categoryLabel: 'Produits & Guides',
    date: '2025',
    readTime: '4 min',
    title: 'SAMRE – Connecter efficacement stages, emplois et événements au Togo et à l’international',
    excerpt:
      'Retour sur le pilotage technique de SAMRE : comment la plateforme centralise les opportunités professionnelles et rapproche directement les jeunes talents des recruteurs.',
    cover: '/images/bernard-consulting.jpg',
    coverPosition: 'center 25%',
    lead:
      'Trouver un stage formateur, décrocher un emploi qualifié ou repérer les grands événements professionnels au Togo ne devrait pas relever du parcours du combattant. En tant que Chef d’Équipe Technique et Lead Technique sur SAMRE, j’ai piloté la conception d’une plateforme pensée pour la rapidité et l’efficacité.',
    sections: [
      {
        heading: 'Un carrefour unique pour les candidats et les entreprises',
        paragraphs: [
          'Les offres d’emploi et de stage circulent souvent de manière éclatée dans des groupes de discussion ou des pages isolées. SAMRE rassemble au même endroit les stages, emplois et événements professionnels, classés et filtrables en quelques secondes.',
        ],
      },
      {
        heading: 'Ce que nous avons bâti côté ingénierie',
        paragraphs: [
          'Pour supporter un volume croissant de candidatures tout en restant fluide sur mobile comme sur ordinateur, l’architecture a été pensée autour de la performance et de la simplicité d’usage.',
        ],
        bullets: [
          'Recherche avancée et filtrage par domaine, type de contrat et localisation.',
          'Tableau de bord dédié aux recruteurs et organisateurs d’événements.',
          'Notifications en temps réel pour ne manquer aucune opportunité ni date limite.',
        ],
      },
      {
        heading: 'Un pont vers des opportunités hors frontières',
        paragraphs: [
          'Au-delà du marché togolais, SAMRE ouvre la porte aux opportunités internationales, permettant aux diplômés et professionnels qualifiés de valoriser leurs compétences auprès d’organisations ambitieuses.',
        ],
      },
    ],
    callout:
      'Piloter SAMRE m’a confirmé une conviction : quand la technologie répond à un besoin concret de la jeunesse et des entreprises, l’adoption est immédiate.',
    whatsappPrompt:
      "Bonjour Bernard, je souhaite échanger avec vous au sujet d'une plateforme web/mobile comme SAMRE.",
  },
  {
    slug: 'architecture-reseau-lan-autonome-restauration-sans-coupure',
    category: 'terrain',
    categoryLabel: 'Sur le terrain',
    date: '2025',
    readTime: '5 min',
    title: 'Architecture réseau LAN autonome : comment éviter les coupures en plein service de restauration',
    excerpt:
      'Pourquoi un restaurant ne doit jamais dépendre d’Internet pour encaisser ou imprimer en cuisine, et comment nous configurons un réseau local fiable à 100 %.',
    cover: '/images/galerie/config-imprimante-lan.jpg',
    coverPosition: 'center 45%',
    inlinePhotos: [
      {
        src: '/images/galerie/installation-reseau-2.jpg',
        alt: 'Installation routeur local COMFAST et paramétrage réseau',
        position: 'center 20%',
      },
      {
        src: '/images/galerie/glace-royale-terrain-laptops.jpg',
        alt: 'Postes de déploiement et tests réseau sur le terrain',
        position: 'center 55%',
      },
    ],
    lead:
      'Imaginez un samedi soir à 20h30 : la salle est pleine, les commandes s’enchaînent… et la connexion Internet tombe. Si votre logiciel de caisse dépend entièrement du cloud, tout s’arrête. Voici comment nous éliminons définitivement ce risque sur le terrain.',
    sections: [
      {
        heading: 'Le principe clé : le réseau local (LAN) d’abord',
        paragraphs: [
          'Nous installons un serveur local dédié relié à un routeur et un switch interne dédiés exclusivement à l’établissement. Les caisses, les tablettes des serveurs et les imprimantes thermiques communiquent directement sur le réseau local, sans jamais avoir besoin d’Internet.',
        ],
      },
      {
        heading: 'Adresses IP fixes et impression thermique ESC/POS directe',
        paragraphs: [
          'Une cause fréquente de panne dans les restaurants mal configurés est le changement automatique d’adresse IP des imprimantes après une coupure de courant. Pour éviter cela, nous appliquons une discipline réseau stricte :',
        ],
        bullets: [
          'Attribution d’adresses IP statiques à chaque imprimante (cuisine, bar, glacier, caisse).',
          'Câblage Ethernet propre pour les équipements critiques afin d’éviter les interférences Wi-Fi.',
          'Tests de redémarrage complet avant livraison pour garantir une reprise automatique.',
        ],
      },
      {
        heading: 'Synchronisation intelligente dès le retour d’Internet',
        paragraphs: [
          'Pendant une coupure Internet, le service continue normalement à 100 %. Dès que la connexion revient, les rapports et sauvegardes se synchronisent automatiquement pour permettre le suivi à distance.',
        ],
      },
    ],
    callout:
      'Sur le terrain, la fiabilité ne vient pas du hasard : un bon câblage, des IP fixes et une architecture offline-first font toute la différence aux heures de pointe.',
    whatsappPrompt:
      "Bonjour Bernard, j'ai besoin d'une architecture réseau LAN et caisse POS fiable sans coupure pour mon activité.",
  },
  {
    slug: 'soutenance-licence-informatique-securite-universite-formatec',
    category: 'parcours',
    categoryLabel: 'Parcours',
    date: 'Août 2026',
    readTime: '3 min',
    title: 'Ma soutenance de Licence en Informatique et Sécurité Informatique à l’Université FORMATEC',
    excerpt:
      'Retour sur une étape marquante de mon parcours : la soutenance de mon mémoire « CONCEPTION ET RÉALISATION D’UNE PLATEFORME DES COURS EN LIGNE : CAS DE VOLONTEUNIVERSITY » devant le jury FORMATEC.',
    cover: '/images/galerie/soutenance-diplome.jpg',
    coverPosition: 'center 18%',
    inlinePhotos: [
      {
        src: '/images/galerie/soutenance-jury.jpg',
        alt: 'Photo avec les membres du jury FORMATEC',
        position: 'center 24%',
      },
      {
        src: '/images/galerie/soutenance-deliberation.jpg',
        alt: 'Délibération du jury lors de la soutenance',
        position: 'center 30%',
      },
    ],
    lead:
      'Soutenir son mémoire de Licence en Informatique et Sécurité Informatique à l’Université FORMATEC est bien plus qu’un aboutissement académique : c’est la validation rigoureuse d’années de travail, de pratique terrain et d’exigence sur la qualité logicielle.',
    sections: [
      {
        heading: 'Le thème : « CONCEPTION ET RÉALISATION D’UNE PLATEFORME DES COURS EN LIGNE : CAS DE VOLONTEUNIVERSITY »',
        paragraphs: [
          'Mon mémoire portait sur un besoin réel de l’enseignement supérieur : moderniser l’accès aux cours, aux évaluations et au suivi pédagogique à travers une plateforme sécurisée et adaptée au contexte local.',
        ],
      },
      {
        heading: 'Sécurité informatique et architecture dès la conception',
        paragraphs: [
          'Fidèle à ma spécialisation en sécurité informatique, l’accent a été mis sur la protection des comptes utilisateurs, la séparation des rôles (étudiants, enseignants, administrateurs), la protection contre les failles web courantes (OWASP) et l’intégrité des données académiques.',
        ],
      },
      {
        heading: 'Une étape qui renforce mon engagement sur le terrain',
        paragraphs: [
          'Cette soutenance validée avec succès confirme ma double approche : combiner la rigueur théorique en sécurité informatique avec l’expérience concrète de plus de 12 solutions déjà déployées en production.',
        ],
      },
    ],
    callout:
      'Merci aux membres du jury de l’Université FORMATEC - M. AKANATE Alassani, M. ADATE Kokou, M. KPOGLI et Mme AGBEGNAN Ablavi - ainsi qu’à mes encadrants et à tous ceux qui m’accompagnent dans cette aventure technologique.',
    whatsappPrompt:
      "Bonjour Bernard, félicitations pour votre parcours ! J'aimerais échanger avec vous sur un projet.",
  },
];
