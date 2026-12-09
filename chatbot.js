// Assistant du 92Lab : chatbot FAQ (réponses prévues à l'avance, sans IA)
(function () {
  var MAIL = 'association92lab@gmail.com';
  var TEL1 = ['06 01 32 34 46', '+33601323446'];
  var TEL2 = ['07 81 77 49 77', '+33781774977'];

  var CONTACT_LIENS = [
    { t: '✉ Écrire un mail', h: 'mailto:' + MAIL },
    { t: '📞 ' + TEL1[0], h: 'tel:' + TEL1[1] },
    { t: '📞 ' + TEL2[0], h: 'tel:' + TEL2[1] }
  ];

  /* ------------------------------------------------------------------
     LES QUESTIONS / RÉPONSES
     Pour ajouter ou modifier une réponse, change simplement une ligne
     ci-dessous :
       mots  = les mots que les gens peuvent taper (sans accents, en
               minuscules). Un mot terminé par * accepte toutes les fins
               (ex. benevol* → bénévole, bénévolat, bénévoles…).
               Une expression avec des espaces doit apparaître telle quelle.
       r     = la réponse (le HTML simple est accepté : <b>, <br>)
       liens = les boutons sous la réponse
     ------------------------------------------------------------------ */
  var FAQ = [
    {
      id: 'bonjour',
      mots: ['bonjour', 'bonsoir', 'salut', 'coucou', 'hello', 'hey', 'cc'],
      r: 'Bonjour ! 👋 Je suis l\'assistant du 92Lab. Choisis un sujet ci-dessous ou écris ta question.'
    },
    {
      id: 'merci',
      mots: ['merci', 'super', 'parfait', 'genial', 'au revoir', 'bye', 'a bientot'],
      r: 'Avec plaisir ! 😊 À bientôt au Lab.'
    },
    {
      id: 'adherer',
      mots: ['adher*', 'inscri*', 'cotisation', 'membre', 'rejoindre', 'rejoins', 'comment participer'],
      r: '<b>Pour adhérer</b> : va sur la page « Rejoins l\'expérience ». Tu peux payer en ligne (HelloAsso, paiement sécurisé) ou en espèces / par chèque. Dans tous les cas, tu dois aussi <b>remplir le formulaire</b> de la page.<br><b>Cotisation : 15 € pour l\'année 2026/2027 (offre de lancement)</b>, ateliers compris.',
      liens: [{ t: 'Adhérer', h: 'adherer.html' }]
    },
    {
      id: 'prix',
      mots: ['prix', 'tarif*', 'combien', 'cout*', 'coute', 'payant', 'gratuit*', 'euro*', 'cher', 'cotise'],
      r: 'L\'adhésion coûte <b>15 € pour l\'année</b> (2026/2027) : c\'est une <b>offre de lancement</b>. <b>Les ateliers sont compris</b> dans la cotisation.',
      liens: [{ t: 'Adhérer', h: 'adherer.html' }]
    },
    {
      id: 'paiement',
      mots: ['espece*', 'cheque*', 'paiement', 'payer', 'helloasso', 'carte bancaire', 'cb'],
      r: 'Tu peux régler <b>en ligne</b> (HelloAsso, sécurisé) ou <b>en espèces / par chèque</b>. Pour ces deux derniers, indique-le dans le formulaire : on te recontacte rapidement pour convenir des modalités et confirmer ton adhésion.',
      liens: [{ t: 'Page d\'adhésion', h: 'adherer.html' }]
    },
    {
      id: 'formulaire',
      mots: ['formulaire*', 'autorisation*', 'droit a l image', 'papier*', 'document*', 'dossier'],
      r: 'Le formulaire est <b>obligatoire pour tout le monde</b>, même si tu paies en ligne : il contient les autorisations nécessaires (droit à l\'image, autorisations diverses, etc.). Tu le trouves sur la page d\'adhésion.',
      liens: [{ t: 'Remplir le formulaire', h: 'adherer.html' }]
    },
    {
      id: 'anglais',
      mots: ['anglais', 'english', 'langue*', 'parler anglais', 'conversation', 'lets talk', 'saynete*', 'ateliers d anglais'],
      r: '<b>Ateliers d\'anglais « Let\'s talk ! »</b> 🇬🇧 Pour les <b>CE2, CM1, CM2 et collégiens</b> : on discute, on joue, on fait de petites saynètes, sans stress et sans notes.<br>📅 <b>Le mercredi</b> : 15h–16h pour le primaire, 16h–17h pour le collège (début le <b>mercredi 9 décembre</b>)<br>📍 Square Albert Camus (VLG)<br>💶 15 € l\'année (tarif de lancement), places limitées.<br>Inscriptions : Méline 07 81 77 49 77 · Haissatou 06 01 32 34 46 · association92lab@gmail.com',
      liens: [{ t: 'Voir le flyer', h: 'images/flyer-anglais.pdf' }, { t: 'Nouveaux ateliers', h: 'index.html#nouveaux-ateliers' }]
    },
    {
      id: 'brevet',
      mots: ['brevet*', 'dnb', 'oral du brevet', 'preparation*', 'examen*', '3eme', 'troisieme', 'francais', 'histoire*', 'geographie', 'geo', 'emc', 'oral', 'redaction', 'objectif brevet'],
      r: '<b>Atelier « Objectif brevet ! »</b> 🎓 Pour les <b>élèves de 3e (brevet 2027)</b> : français (travail sur le texte, rédaction), histoire-géographie et EMC (analyse de documents, développement construit) et <b>oral du brevet</b> (choisir son projet, construire son exposé, s\'entraîner devant un jury).<br>📅 <b>Le samedi de 9h à 11h</b> (début le <b>samedi 12 décembre</b>)<br>📍 Square Albert Camus (VLG)<br>💶 15 € l\'année (tarif de lancement), places limitées.<br>Inscriptions : Méline 07 81 77 49 77 · Haissatou 06 01 32 34 46 · association92lab@gmail.com',
      liens: [{ t: 'Voir le flyer', h: 'images/flyer-brevet.pdf' }, { t: 'Nouveaux ateliers', h: 'index.html#nouveaux-ateliers' }]
    },
    {
      id: 'ipsa',
      mots: ['ipsa', 'ingenieur*', 'aeronautique*', 'spatial*', 'espace', 'ivry', 'orientation', 'metier*', 'avion*', 'fusee*'],
      r: '<b>Sortie « Cap sur l\'IPSA ! »</b> 🚀 Pour les <b>élèves de 3e</b> : une journée découverte des métiers de l\'ingénieur à l\'IPSA, école d\'ingénieurs de l\'air et de l\'espace (campus de Paris-Ivry).<br>📅 Une date au choix, à fixer avec les familles : <b>samedi 16 janvier</b>, <b>lundi 8 février</b> ou <b>samedi 13 mars 2027</b>.<br>Inscriptions : Méline 07 81 77 49 77 · association92lab@gmail.com',
      liens: [{ t: 'Voir la sortie', h: 'hors-les-murs.html' }, { t: 'Voir le flyer', h: 'images/flyer-ipsa.pdf' }]
    },
    {
      id: 'horaires',
      mots: ['horaire*', 'heure*', 'quand', 'vendredi', 'jour*', 'planning', 'calendrier', 'annule*', 'a quelle heure', 'semaine'],
      r: '<b>Les ateliers ont lieu tous les vendredis</b>, à l\'espace Nelly Roussel, en salle Océan. Depuis le 30 octobre, c\'est adapté à chaque âge :<br>🧩 <b>Du CP à la 6ème</b> : 17h – 18h, Scratch, avec Nathan<br>💻 <b>De la 5ème à la 3ème</b> : 17h – 19h, Python, IA, Java…, avec Naïm<br>Il y a aussi de <b>nouveaux ateliers</b> : <b>anglais le mercredi</b> (15h–16h primaire, 16h–17h collège, début le 9 décembre) et <b>préparation au brevet le samedi</b> de 9h à 11h (3e, début le 12 décembre), square Albert Camus.<br>En cas d\'annulation, c\'est annoncé sur la page « Ça bouge ! ».',
      liens: [{ t: 'Voir les actualités', h: 'index.html#ca-bouge' }]
    },
    {
      id: 'ateliers',
      mots: ['atelier*', 'labo', 'pole*', 'activite*', 'programmation', 'robotique', 'electronique', 'maths', 'mathematique*', 'physique', 'chimie', 'biologie', 'astronomie', 'ecologie', 'science*', 'proposez', 'faites'],
      r: 'Le Labo, c\'est <b>neuf pôles</b> pour expérimenter, comprendre et créer :<br>💻 Numérique & Code · 🤖 Robotique & Électronique · 🔬 Sciences exactes · 🌍 Vivant & Univers · 📚 Soutien scolaire · 🎤 Rencontres & Conférences · 🗣️ Expression & Langues · 🧭 Sorties & Découvertes · 🏆 Concours & Défis.<br>Nouveau : des <b>ateliers d\'anglais</b> (mercredi) et une <b>préparation au brevet</b> pour les 3e (samedi 9h–11h).<br>Les ateliers de programmation ont lieu <b>le vendredi</b> : <b>Scratch</b> du CP à la 6ème (17h – 18h, avec Nathan) et <b>Python, IA, Java…</b> de la 5ème à la 3ème (17h – 19h, avec Naïm).',
      liens: [{ t: 'Découvrir le Labo', h: 'index.html#labo' }]
    },
    {
      id: 'age',
      mots: ['age*', 'ans', 'a partir de', 'trop jeune', 'trop vieux', 'enfant*', 'ecole', 'college', 'lycee', 'primaire'],
      r: 'Les ateliers sont ouverts <b>du CP à la 3ème</b> : du CP à la 6ème (Scratch) et de la 5ème à la 3ème (Python, IA, Java…).<br>Les ateliers d\'anglais accueillent les <b>CE2 au collège</b> et la préparation au brevet les <b>3e</b>.<br>Les fiches de révision et quiz de Level Up s\'adressent aux élèves <b>du CE2 à la 3ème</b>.',liens: [{ t: 'Voir les horaires', h: 'index.html#ca-bouge' }]
    },
    {
      id: 'ordi',
      mots: ['ordi*', 'pc', 'portable*', 'chargeur', 'apporter', 'amener', 'emmener', 'materiel', 'prendre', 'equipement', 'mac', 'tablette'],
      r: 'Oui, <b>il faut apporter son ordinateur et son chargeur</b>. L\'ordinateur doit être <b>assez puissant pour pouvoir coder et faire tourner des programmes</b>. Dans l\'Antisèche, tu trouveras les logiciels à installer (Python, VS Code, Scratch).',
      liens: [{ t: 'Voir l\'Antisèche', h: 'flash-lab.html#antiseche' }]
    },
    {
      id: 'devoirs',
      mots: ['devoir*', 'soutien', 'scolaire*', 'methodologie', 'aide scolaire', 'cours particulier*', 'rattrapage', 'reviser', 'revision*'],
      r: 'L\'<b>aide aux devoirs</b> est <b>en cours d\'installation</b> : elle n\'est pas encore disponible. Nous cherchons justement des bénévoles pour la mettre en place. Si tu peux nous aider, dis-nous-le !',
      liens: [{ t: 'Devenir bénévole', h: 'contact.html#benevoles' }]
    },
    {
      id: 'lieu',
      mots: ['adresse*', 'lieu*', 'situe*', 'localis*', 'plan', 'villeneuve*', 'roussel', 'ocean', 'trouve*', 'acces', 'ou etes', 'ou est', 'ou se', 'ou vous', 'ou ca', 'ou on'],
      r: 'Le 92Lab est à <b>Villeneuve-la-Garenne (92390)</b>. Les ateliers ont lieu à l\'<b>espace Nelly Roussel</b>, en <b>salle Océan</b>.',
      liens: [{ t: '📍 Voir sur la carte', h: 'https://www.google.com/maps/search/?api=1&query=92390+Villeneuve-la-Garenne' }]
    },
    {
      id: 'contact',
      mots: ['contact*', 'mail*', 'email*', 'courriel', 'telephone', 'tel', 'appeler', 'appel', 'numero*', 'joindre', 'ecrire', 'instagram', 'insta', 'reseaux', 'parler', 'humain', 'question'],
      r: 'Tu peux nous joindre :<br>✉ <b>' + MAIL + '</b><br>📞 <b>' + TEL1[0] + '</b> ou <b>' + TEL2[0] + '</b><br>📸 Instagram : <b>@asso92lab</b>',
      liens: CONTACT_LIENS.concat([{ t: '📸 Instagram', h: 'https://www.instagram.com/asso92lab' }])
    },
    {
      id: 'benevole',
      mots: ['benevol*', 'aider', 'volontaire*', 'animer', 'animateur*', 'animatrice*', 'intervenir', 'enseigner', 'transmettre', 'donner de mon temps', 'proposer mes services', 'engager', 'mission*', 'passionne*', 'partager ma passion'],
      r: '<b>Nous cherchons activement des bénévoles !</b> 🙌 Pour animer des <b>ateliers scientifiques</b> (physique-chimie, biologie, programmation et Scratch, maths et modélisation, astronomie, électronique et robotique), mais aussi pour l\'<b>aide aux devoirs</b>, l\'art oratoire ou la mémorisation.<br>Tu choisis un rôle sur mesure, selon ton temps et tes envies. Écris-nous ou appelle-nous : on en parle !',
      liens: [{ t: 'Je me lance 🚀', h: 'mailto:' + MAIL + '?subject=Je%20veux%20devenir%20b%C3%A9n%C3%A9vole%20!' }, { t: TEL1[0], h: 'tel:' + TEL1[1] }, { t: 'En savoir plus', h: 'contact.html#benevoles' }]
    },
    {
      id: 'don',
      mots: ['don', 'dons', 'donner', 'donation*', 'soutenir', 'soutien financier', 'financer', 'financement', 'cagnotte', 'impot*', 'defiscalisation', 'recu fiscal', 'faire un don'],
      r: '<b>Merci de vouloir soutenir le Lab !</b> 💙 Chaque don, petit ou grand, ponctuel ou régulier, permet d\'acheter du matériel, d\'organiser des sorties et de garder les ateliers accessibles à tous.<br>Les dons peuvent ouvrir droit à une <b>réduction d\'impôt</b> : écris-nous pour connaître les modalités.',
      liens: [{ t: 'Faire un don 💙', h: 'https://www.helloasso.com/associations/92lab/formulaires/1' }, { t: 'Nous écrire', h: 'mailto:' + MAIL + '?subject=Soutenir%20le%2092Lab' }]
    },
    {
      id: 'mecenat',
      mots: ['mecen*', 'entreprise*', 'societe*', 'sponsor*', 'parrain*', 'rse', 'fondation*', 'sponsoring'],
      r: '<b>Entreprises, soutenez la jeunesse scientifique de votre territoire !</b> 🏆 Deux formes possibles : le <b>mécénat d\'entreprise</b> et le <b>parrainage</b> (d\'un jeune, d\'un atelier ou d\'un projet, avec un impact direct et visible). Les dons peuvent ouvrir droit à une réduction d\'impôt.<br>Écrivez-nous, on vous explique tout simplement.',
      liens: [{ t: 'Écrire au Lab', h: 'mailto:' + MAIL + '?subject=Soutenir%20le%2092Lab%20(parrainage%20%2F%20m%C3%A9c%C3%A9nat)' }, { t: TEL1[0], h: 'tel:' + TEL1[1] }, { t: 'En savoir plus', h: 'contact.html#mecenat' }]
    },
    {
      id: 'stage3',
      fin: '2027-02-05',
      mots: ['stage 3eme', 'stage de 3eme', 'stage d observation', 'stage de troisieme', 'stage college', 'stage', 'troisieme', '3eme', 'collegien*', 'collegienne*', 'dauphine', 'ceremade', 'lamsade', 'observation'],
      r: '<b>Stage d\'observation de 3ème</b> 🎓<br>Les laboratoires de recherche en informatique et en mathématiques de l\'université <b>Paris Dauphine-PSL</b> (CEREMADE et LAMSADE) accueillent des collégiennes et des collégiens pour leur stage d\'observation de 3ème, <b>la semaine du 1er au 5 février 2027</b>.<br>Les démarches sont détaillées dans Flash Lab, rubrique « Opportunités ».',
      liens: [{ t: 'Voir les démarches', h: 'https://www.ceremade.dauphine.fr/fr/actualites/stage-dobservation-de-3eme-2027.html' }, { t: 'Voir l\'opportunité', h: 'flash-lab.html#opportunites' }]
    },
    {
      id: 'partenariat',
      mots: ['partenaire*', 'partenariat*', 'professionnel*', 'metier*', 'stagiaire*', 'stage*', 'conference*', 'visite*', 'coacher', 'orienter', 'orientation', 'temoignage*', 'intervenant*', 'collaborer', 'collaboration'],
      r: '<b>Professionnels, ouvrez les portes de votre métier !</b> 🤝 Vous pouvez :<br>• présenter votre métier aux jeunes<br>• accueillir un stagiaire (collégiens et lycéens cherchent des stages d\'observation)<br>• donner une conférence<br>• faire visiter votre entreprise<br>• coacher et orienter<br>• proposer un projet commun, un défi ou un atelier sur mesure<br>Un échange, un café, une idée : parlons-en !',
      liens: [{ t: 'Devenir partenaire', h: 'mailto:' + MAIL + '?subject=Proposition%20de%20partenariat%20professionnel' }, { t: 'En savoir plus', h: 'contact.html#partenariat' }]
    },
    {
      id: 'materiel',
      mots: ['don de materiel', 'donner du materiel', 'donner des ordinateurs', 'donner des livres', 'don de livres', 'donner mes livres', 'donner un livre', 'donner un ordinateur', 'donner mon ordinateur', 'materiel informatique', 'composants', 'livres', 'instruments', 'ancien ordinateur', 'vieil ordinateur', 'vieux ordinateur', 'ordinateur a donner', 'ordinateurs a donner', 'materiel a donner', 'a donner', 'ordinateurs usages', 'recuperer'],
      r: 'Ce que vous n\'utilisez plus peut servir ici ! 🔧 Nous acceptons les <b>dons de matériel</b> : ordinateurs, composants, instruments, livres… Écrivez-nous pour qu\'on organise ça ensemble.',
      liens: [{ t: 'Nous écrire', h: 'mailto:' + MAIL + '?subject=Don%20de%20mat%C3%A9riel' }, { t: TEL1[0], h: 'tel:' + TEL1[1] }]
    },
    {
      id: 'biblio',
      mots: ['biblio*', 'bibliotheque*', 'livre*', 'magazine*', 'revue*', 'bd', 'bande dessinee*', 'emprunt*', 'pret', 'preter', 'lire', 'lecture', 'lecteur*', 'bouquin*', 'rendre', 'retour', 'garder'],
      r: '<b>Biblio\'Lab, la bibliothèque du Lab</b> 📚 Tu peux y emprunter des livres, magazines et BD (Images Doc, Les Savanturiers, Virgule, Cosinus…).<br>• Réservé aux <b>adhérents</b><br>• <b>1 document à la fois</b><br>• Prêt de <b>2 semaines</b><br>• <b>Sur place</b> ou en nous <b>écrivant</b> pour le réserver',
      liens: [{ t: 'Voir le catalogue', h: 'biblio-lab.html' }, { t: 'Nous écrire', h: 'mailto:' + MAIL + '?subject=Emprunt%20Biblio%27Lab' }]
    },
    {
      id: 'dojo',
      mots: ['dojo', 'level up', 'levelup', 'level-up', 'aide a la scolarite', 'scolarite', 'quiz*', 'quizz*', 'fiche*', 'fiche de revision', 'fiches de revision', 'revision*', 'reviser', 'm entrainer', 's entrainer', 'entrainement', 'exercice*', 'test en ligne', 'tests en ligne', 'controle*', 'interro*'],
      r: '<b>Level Up</b> 🚀 C\'est l\'espace d\'aide à la scolarité pour s\'entraîner : des <b>fiches de révision</b> et des <b>quiz</b> corrigés en ligne, pour réviser à son rythme, <b>du CE2 à la 3ème</b> (en lien avec l\'accompagnement scolaire).',
      liens: [{ t: 'Aller à Level Up', h: 'level-up.html' }]
    },
    {
      id: 'cagnotte',
      mots: ['cagnotte*', 'don', 'dons', 'donner', 'faire un don', 'soutenir', 'soutien financier', 'voyage*', 'pleneuf*', 'char a voile', 'financer', 'participer a la cagnotte'],
      r: '<b>Cagnotte en ligne</b> 🌊 Jusqu\'au <b>25 janvier 2027</b>, tu peux aider <b>25 élèves du collège Georges Pompidou</b> à partir en voyage scientifique à Pléneuf-Val-André (20 au 24 avril 2027) : météo, char à voile, itinéraires de vol… Chaque don compte, même petit !',
      liens: [{ t: 'Faire un don', h: 'https://trousseaprojets.fr/projet/25094-voyage-scientifique-pour-les-eleves-de-vlg' }, { t: 'Voir sur le site', h: 'index.html#cagnotte' }]
    },
    {
      id: 'radar',
      mots: ['radar', 'video*', 'article*', 'documentaire*', 'lien utile', 'liens utiles', 'site de science', 'sites de sciences', 'chaine*', 'youtube', 'me cultiver', 'en savoir plus sur les sciences'],
      r: '<b>Le Radar</b> 📡 Dans Flash Lab, les vidéos, articles et liens que le Lab a repérés pour nourrir ta curiosité scientifique : à voir, à lire, à explorer !',
      liens: [{ t: 'Ouvrir le Radar', h: 'flash-lab.html#radar' }]
    },
    {
      id: 'sortie',
      mots: ['weekend', 'week end', 'ce week end', 'que faire', 'quoi faire', 'on fait quoi', 'idee*', 'sortie*', 'sortir', 'bon plan', 'bons plans', 'agenda', 'evenement*', 'hors les murs', 'animation*', 'a faire', 'programme', 'vacances', 'mercredi', 'samedi', 'dimanche', 'occuper'],
      r: 'Des idées de sorties et de bons plans, c\'est dans <b>« Hors les murs »</b> ! 🧭 Tu y trouves nos événements (ceux qui sont terminés sont marqués « Déjà passé ») et des lieux à visiter, comme le Musée des Arts et Métiers, ouvert du mardi au dimanche.',
      liens: [{ t: 'Voir Hors les murs', h: 'hors-les-murs.html' }, { t: 'Ça bouge ! (actus)', h: 'index.html#ca-bouge' }]
    },
    {
      id: 'muam',
      mots: ['musee*', 'musee', 'muam', 'arts et metiers', 'cnam', 'paris', 'reaumur'],
      r: '<b>Musée des Arts et Métiers (MuAM)</b> 🏛️<br>📍 60 rue Réaumur - 75003 Paris<br>📅 Du mardi au dimanche, de 10h à 18h<br>🌙 Nocturne le vendredi jusqu\'à 21h<br>📞 01 53 01 82 00<br>Chaque jour, des visites, démonstrations et ateliers sont proposés.',
      liens: [{ t: 'Voir le programme', h: 'https://www.arts-et-metiers.net/agenda/recherche?f%5B0%5D=agenda_manifestation%3A132' }, { t: 'Hors les murs', h: 'hors-les-murs.html' }]
    },
    {
      id: 'evenement',
      fin: '2026-10-17',
      mots: ['fete de la science', 'abeille*', 'apiculture', 'apiculteur*', 'miel', '17 octobre', 'crepe*', 'barbecue', 'maquillage', 'peinture', 'stand*'],
      r: '<b>Animation apiculture, Fête de la Science</b> 🐝<br>📅 Samedi 17 octobre · ⏰ 14h à 18h<br>📍 Parvis de l\'espace Nelly Roussel et jardin Myosotis<br>Au programme : stands de maquillage et de peinture, pots de miel (distribution avec ticket), rencontre avec l\'apiculteur, crêpes et barbecue pour finir.',
      liens: [{ t: 'Tous les événements', h: 'hors-les-murs.html' }]
    },
    {
      id: 'association',
      mots: ['association', '92lab', 'c est quoi', 'qui etes', 'qui sommes', 'presentation', 'histoire', 'equipe', 'mamans', 'objectif*', 'vision', 'cree*', 'fondatrice*'],
      r: 'Le 92Lab est une association qui veut <b>démocratiser l\'accès aux sciences</b> pour les jeunes des quartiers. Elle a été créée par des mamans qui croient au potentiel de chaque jeune : <i>« Nos quartiers regorgent de génies. Nous sommes là pour les révéler. »</i>',
      liens: [{ t: 'Notre histoire', h: 'etincelle.html' }]
    },
    {
      id: 'antiseche',
      mots: ['antiseche*', 'cours', 'lien*', 'ressource*', 'revoir', 'rappel*', 'python', 'scratch', 'vscode', 'visual studio', 'telecharger', 'installer', 'tutoriel*', 'apprendre'],
      r: 'Tous les rappels de cours et les liens utiles (Python, Scratch, VS Code…) sont dans <b>Flash Lab → Antisèche</b> 📝',
      liens: [{ t: 'Ouvrir l\'Antisèche', h: 'flash-lab.html#antiseche' }]
    },
    {
      id: 'photos',
      mots: ['photo*', 'video*', 'flash lab', 'blog', 'images'],
      r: 'Les photos et vidéos de nos ateliers, sorties et événements sont dans <b>Flash Lab</b> 📸',
      liens: [{ t: 'Voir Flash Lab', h: 'flash-lab.html' }]
    }
  ];

  var CHIPS = [
    { t: 'Adhérer', q: 'adhérer' },
    { t: 'Horaires', q: 'horaires' },
    { t: 'Ateliers d\'anglais', q: 'ateliers d\'anglais' },
    { t: 'Préparation au brevet', q: 'préparation au brevet' },
    { t: 'Âge', q: 'à partir de quel âge ?' },
    { t: 'Quel matériel ?', q: 'faut-il apporter son ordinateur ?' },
    { t: 'Devenir bénévole', q: 'je veux devenir bénévole' },
    { t: 'Faire un don', q: 'faire un don' },
    { t: 'Mécénat', q: 'mécénat entreprise' },
    { t: 'Partenariat', q: 'partenariat professionnel' },
    { t: 'Emprunter un livre', q: 'emprunter un livre' },
    { t: 'Idées de sortie', q: 'une idée de sortie ?' },
    { t: 'Où êtes-vous ?', q: 'où êtes-vous ?' },
    { t: 'Contact', q: 'contact' }
  ];

  var ACCUEIL = 'Bonjour ! 👋 Je suis l\'assistant du 92Lab. Je réponds aux questions les plus fréquentes : adhésion, horaires, matériel, bénévolat, dons… Choisis un sujet ou écris ta question.';
  var INCONNU = 'Je n\'ai pas la réponse à cette question 🤔 Mais l\'équipe sera ravie de te répondre directement :';

  /* ---------- Moteur de recherche (mots-clés) ---------- */
  function normaliser(s) {
    return ' ' + s.toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[’']/g, ' ')
      .replace(/[^a-z0-9 ]+/g, ' ')
      .replace(/\s+/g, ' ').trim() + ' ';
  }

  function score(entree, texte, mots) {
    var total = 0;
    entree.mots.forEach(function (m) {
      if (m.indexOf(' ') !== -1) {
        if (texte.indexOf(' ' + m + ' ') !== -1) total += 4;
      } else if (m.charAt(m.length - 1) === '*') {
        var racine = m.slice(0, -1);
        if (mots.some(function (w) { return w.indexOf(racine) === 0; })) total += 2;
      } else if (mots.indexOf(m) !== -1) {
        total += 2;
      }
    });
    return total;
  }

  function chercher(question) {
    var texte = normaliser(question);
    var mots = texte.trim().split(' ');
    var meilleur = null, max = 0;
    FAQ.forEach(function (e) {
      var s = score(e, texte, mots);
      if (s > max) { max = s; meilleur = e; }
    });
    return meilleur;
  }

  /* ---------- Interface ---------- */
  var racine = document.createElement('div');
  racine.className = 'chat';
  racine.innerHTML =
    '<div class="chat-panneau" role="dialog" aria-label="Assistant du 92Lab" hidden>' +
      '<div class="chat-entete">' +
        '<div class="chat-titre"><span class="chat-avatar" aria-hidden="true">🔬</span>' +
          '<div><strong>Assistant du Lab</strong><small>Réponses aux questions fréquentes</small></div></div>' +
        '<button type="button" class="chat-fermer" aria-label="Fermer le chat">✕</button>' +
      '</div>' +
      '<div class="chat-messages" aria-live="polite"></div>' +
      '<div class="chat-chips" aria-label="Sujets suggérés"></div>' +
      '<form class="chat-form" autocomplete="off">' +
        '<input type="text" class="chat-champ" placeholder="Écris ta question…" aria-label="Ta question" maxlength="200">' +
        '<button type="submit" class="chat-envoyer" aria-label="Envoyer">➤</button>' +
      '</form>' +
    '</div>' +
    '<button type="button" class="chat-bulle" aria-label="Ouvrir le chat" aria-expanded="false">💬<span class="chat-bulle-texte">Une question ?</span></button>';
  document.body.appendChild(racine);

  var panneau = racine.querySelector('.chat-panneau');
  var bulle = racine.querySelector('.chat-bulle');
  var zone = racine.querySelector('.chat-messages');
  var zoneChips = racine.querySelector('.chat-chips');
  var form = racine.querySelector('.chat-form');
  var champ = racine.querySelector('.chat-champ');

  function basculer(ouvrir) {
    panneau.hidden = !ouvrir;
    racine.classList.toggle('ouvert', ouvrir);
    bulle.setAttribute('aria-expanded', ouvrir ? 'true' : 'false');
    bulle.setAttribute('aria-label', ouvrir ? 'Fermer le chat' : 'Ouvrir le chat');
    if (ouvrir) { defiler(); champ.focus(); }
  }

  function defiler() { zone.scrollTop = zone.scrollHeight; }

  function ajouter(type, contenu, liens) {
    var m = document.createElement('div');
    m.className = 'chat-msg chat-' + type;
    if (type === 'bot') m.innerHTML = contenu; else m.textContent = contenu;
    if (liens && liens.length) {
      var l = document.createElement('div');
      l.className = 'chat-liens';
      liens.forEach(function (x) {
        var a = document.createElement('a');
        a.href = x.h;
        a.textContent = x.t;
        if (/^https?:/.test(x.h)) { a.target = '_blank'; a.rel = 'noopener'; }
        l.appendChild(a);
      });
      m.appendChild(l);
    }
    zone.appendChild(m);
    defiler();
  }

  function aujourdhui() {
    try {
      return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });
    } catch (err) {
      var d = new Date();
      return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    }
  }

  function repondre(question) {
    var e = chercher(question);
    setTimeout(function () {
      if (e && e.fin && aujourdhui() > e.fin) {
        ajouter('bot', '⏳ <b>Déjà passé !</b> Cet événement a déjà eu lieu. Voici ce qui était prévu :<br><br>' + e.r, e.liens);
      } else if (e) ajouter('bot', e.r, e.liens);
      else ajouter('bot', INCONNU, CONTACT_LIENS);
    }, 350);
  }

  function poser(question) {
    question = question.trim();
    if (!question) return;
    ajouter('user', question);
    repondre(question);
  }

  CHIPS.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chat-chip';
    b.textContent = c.t;
    b.addEventListener('click', function () { poser(c.q); });
    zoneChips.appendChild(b);
  });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    poser(champ.value);
    champ.value = '';
  });
  bulle.addEventListener('click', function () { basculer(panneau.hidden); });
  racine.querySelector('.chat-fermer').addEventListener('click', function () { basculer(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panneau.hidden) basculer(false);
  });

  ajouter('bot', ACCUEIL);
})();
