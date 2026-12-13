// Ressources & Références : thèmes, types et liste des ressources

export const THEMES = [['analyse', 'Analyse des risques'], ['prevention', 'Prévention des risques'], ['humaine', 'Fiabilité humaine'], ['tous', 'Tous les thèmes']]
export const TYPES = [['site', 'Sites et liens'], ['video', 'Vidéos'], ['logiciel', 'Logiciels et outils'], ['lecture', 'Pour découvrir']]

// Champs de chaque ressource :
//   th : thème, ty : type, niveau, genre (nature du document), titre, d (description),
//   url et src (adresse et domaine du site) ; pour une vidéo YouTube : id et duree.
// Niveau : « Découverte » pour une présentation générale par laquelle commencer (vidéo courte,
//   première lecture, page d'introduction) ; « Approfondissement » pour un document technique,
//   une norme, un article, un rapport, une base de données ou un outil à manipuler.
// Durée des vidéos : relevée sur la page YouTube de chaque vidéo (minutes:secondes).
export const NIVEAUX = ['Découverte', 'Approfondissement']

export const RESSOURCES = [
  // Analyse des risques
  { th: 'analyse', ty: 'site', niveau: 'Découverte', genre: 'Dossier en ligne', titre: 'Évaluation des risques professionnels', d: "La démarche pas à pas de l'INRS, du repérage des dangers au plan d'actions.", url: 'https://www.inrs.fr/demarche/evaluation-risques-professionnels', src: 'inrs.fr' },
  { th: 'analyse', ty: 'site', niveau: 'Approfondissement', genre: 'Base de données', titre: 'ARIA : accidents industriels', d: "Des milliers de retours d'expérience d'accidents réels, classés par secteur et par cause.", url: 'https://www.aria.developpement-durable.gouv.fr/', src: 'aria.developpement-durable.gouv.fr' },
  { th: 'analyse', ty: 'site', niveau: 'Approfondissement', genre: 'Institut de référence', titre: 'Ineris', d: "Études et guides sur les risques industriels, les scénarios d'accident et les barrières de sécurité.", url: 'https://www.ineris.fr/', src: 'ineris.fr' },
  { th: 'analyse', ty: 'site', niveau: 'Approfondissement', genre: 'Support de formation (PDF)', titre: 'AMDEC et modes de défaillance des systèmes', d: "Module de l'OACI qui applique l'AMDEC à la conception de systèmes aéronautiques.", url: 'https://www.icao.int/sites/default/files/WACAF/MeetingDocs/2025/conduite%20des%20enqu%C3%AAtes%20sur%20les%20accidents%20et%20incidents%20d%27aviation/Module-16-Conception-et-Modes-de-defaillance-des-systemes.pdf', src: 'icao.int' },
  { th: 'analyse', ty: 'site', niveau: 'Découverte', genre: 'Guide en ligne', titre: 'AMDEC en 7 étapes', d: "Un guide pratique pour conduire une AMDEC de processus, de l'examen du processus au plan d'actions.", url: 'https://safetyculture.com/fr/themes/amdec', src: 'safetyculture.com' },
  { th: 'analyse', ty: 'site', niveau: 'Découverte', genre: 'Encyclopédie en ligne', titre: 'SKYbrary', d: "Sécurité aérienne : analyses d'accidents, méthodes de gestion du risque, facteurs humains.", url: 'https://skybrary.aero/', src: 'skybrary.aero' },
  { th: 'analyse', ty: 'video', niveau: 'Découverte', titre: "Qu'est-ce que la méthode AMDEC ?", d: "Une présentation rapide, en français, de l'usage de l'AMDEC en conception et en industrialisation.", id: 'pZUTAB8w3YU', duree: '1:24' },
  { th: 'analyse', ty: 'video', niveau: 'Découverte', titre: 'The Bowtie Method Explained', d: 'Le diagramme en nœud papillon : causes, événement redouté, conséquences et barrières, sur un seul schéma (en anglais).', id: '66nY8tezMZs', duree: '4:48' },
  { th: 'analyse', ty: 'logiciel', niveau: 'Approfondissement', genre: 'Bibliothèque Python, gratuite', titre: 'reliability', d: "Ajustement de lois de durée de vie, diagrammes de Weibull, essais accélérés.", url: 'https://reliability.readthedocs.io/', src: 'reliability.readthedocs.io' },
  { th: 'analyse', ty: 'logiciel', niveau: 'Approfondissement', genre: 'Bibliothèque Python, gratuite', titre: 'lifelines', d: "Analyse de survie avec censure : Kaplan-Meier, Weibull, modèle de Cox. Utilisée dans nos deux études.", url: 'https://lifelines.readthedocs.io/', src: 'lifelines.readthedocs.io' },
  { th: 'analyse', ty: 'logiciel', niveau: 'Approfondissement', genre: 'Logiciel commercial', titre: 'BowTieXP', d: 'Construction de diagrammes nœud papillon et suivi des barrières de sécurité.', url: 'https://www.wolterskluwer.com/en/solutions/enablon/bowtie', src: 'wolterskluwer.com' },
  { th: 'analyse', ty: 'lecture', niveau: 'Découverte', genre: 'Première lecture', titre: 'AMDEC', d: 'Historique, types d’AMDEC et grille de criticité.', url: 'https://fr.wikipedia.org/wiki/Analyse_des_modes_de_d%C3%A9faillance,_de_leurs_effets_et_de_leur_criticit%C3%A9', src: 'fr.wikipedia.org' },
  { th: 'analyse', ty: 'lecture', niveau: 'Découverte', genre: 'Première lecture', titre: 'Arbre de défaillances', d: "Comment remonter d'un événement redouté à ses causes combinées.", url: 'https://fr.wikipedia.org/wiki/Arbre_de_d%C3%A9faillances', src: 'fr.wikipedia.org' },
  { th: 'analyse', ty: 'lecture', niveau: 'Découverte', genre: 'Première lecture', titre: 'HAZOP', d: "L'étude de dangers par mots-guides, utilisée en génie des procédés.", url: 'https://en.wikipedia.org/wiki/Hazard_and_operability_study', src: 'en.wikipedia.org' },
  // Prévention des risques
  { th: 'prevention', ty: 'site', niveau: 'Découverte', genre: 'Dossier en ligne', titre: 'Fondamentaux de la prévention', d: "Les principes et l'organisation d'une démarche de prévention en entreprise.", url: 'https://www.inrs.fr/demarche/fondamentaux-prevention', src: 'inrs.fr' },
  { th: 'prevention', ty: 'site', niveau: 'Découverte', genre: 'Dossier en ligne', titre: "Document unique d'évaluation des risques", d: "Comment transcrire l'évaluation et la tenir à jour.", url: 'https://www.inrs.fr/demarche/document-unique', src: 'inrs.fr' },
  { th: 'prevention', ty: 'site', niveau: 'Approfondissement', genre: 'Brochure (PDF)', titre: "L'évaluation des risques professionnels", d: "Brochure INRS ED 6563 : la démarche d'évaluation, point de départ de toute prévention.", url: 'https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6563.pdf', src: 'inrs.fr' },
  { th: 'prevention', ty: 'site', niveau: 'Approfondissement', genre: 'Brochure (PDF)', titre: 'Aide au repérage des risques dans les PME-PMI', d: 'Brochure INRS ED 840 : fiches par risque et exemples de mesures de prévention.', url: 'https://inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-840.pdf', src: 'inrs.fr' },
  { th: 'prevention', ty: 'site', niveau: 'Approfondissement', genre: 'Norme', titre: 'ISO 45001', d: 'Le système de management de la santé et de la sécurité au travail.', url: 'https://www.iso.org/iso-45001-occupational-health-and-safety.html', src: 'iso.org' },
  { th: 'prevention', ty: 'site', niveau: 'Découverte', genre: 'Organisme public (Royaume-Uni)', titre: 'Health and Safety Executive', d: 'Guides pratiques de prévention par secteur et par risque.', url: 'https://www.hse.gov.uk/', src: 'hse.gov.uk' },
  { th: 'prevention', ty: 'video', niveau: 'Découverte', titre: 'INRS : bien évaluer les risques professionnels', d: "Un des 9 films d'animation de l'INRS sur les principes généraux de prévention.", id: 'DHs4-lHKLrQ', duree: '0:54' },
  { th: 'prevention', ty: 'video', niveau: 'Découverte', titre: 'INRS : priorité à la protection collective', d: 'Pourquoi protéger tout le monde d’abord, avant les équipements individuels.', id: 'hAUWsqlmY_4', duree: '0:43' },
  { th: 'prevention', ty: 'logiciel', niveau: 'Découverte', genre: 'Formation en ligne INRS', titre: 'Acquérir les bases en prévention', d: "Présentation de l'autoformation gratuite de l'INRS sur les bases de la prévention des risques professionnels.", url: 'https://www.youtube.com/watch?v=ubvNNvnhupA', src: 'youtube.com' },
  { th: 'prevention', ty: 'logiciel', niveau: 'Découverte', genre: 'Liste de vidéos', titre: 'Premiers pas en prévention', d: "Toutes les vidéos de l'INRS sur les grands principes de la prévention.", url: 'https://www.youtube.com/playlist?list=PL7AC9ED5EF215A0C0', src: 'youtube.com' },
  { th: 'prevention', ty: 'logiciel', niveau: 'Découverte', genre: 'Liste de vidéos', titre: 'Acteurs de la prévention', d: "Les vidéos de l'INRS sur le rôle de chaque acteur de la prévention en entreprise.", url: 'https://www.youtube.com/playlist?list=PLqlw8IH6G3t2XL6oyJjLhDD7Q-yXsSQD0', src: 'youtube.com' },
  // Fiabilité humaine
  { th: 'humaine', ty: 'site', niveau: 'Découverte', genre: 'Organisme public', titre: 'HSE : Human errors', d: "Les types d'erreurs humaines et comment les réduire dans l'industrie.", url: 'https://www.hse.gov.uk/humanfactors/topics/errors.htm', src: 'hse.gov.uk' },
  { th: 'humaine', ty: 'site', niveau: 'Approfondissement', genre: 'Article de référence', titre: 'J. Reason, « Human error: models and management »', d: "L'article de 2000 qui oppose l'approche par la personne et l'approche par le système.", url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1070929', src: 'pmc.ncbi.nlm.nih.gov' },
  { th: 'humaine', ty: 'site', niveau: 'Découverte', genre: 'Encyclopédie en ligne', titre: 'Modèle de Reason (SKYbrary)', d: 'Le modèle du fromage suisse appliqué à la sécurité aérienne.', url: 'https://skybrary.aero/index.php/James_Reason_HF_Model', src: 'skybrary.aero' },
  { th: 'humaine', ty: 'site', niveau: 'Approfondissement', genre: 'Rapport (PDF)', titre: 'Review of human reliability assessment methods', d: "Rapport du Health and Safety Laboratory qui compare les méthodes d'évaluation de la fiabilité humaine.", url: 'https://www.icheme.org/media/17251/rr679.pdf', src: 'icheme.org' },
  { th: 'humaine', ty: 'site', niveau: 'Découverte', genre: 'Glossaire', titre: 'Swiss cheese model (PSNet)', d: 'Le même modèle vu depuis la sécurité des patients.', url: 'https://psnet.ahrq.gov/glossary/swiss-cheese-model', src: 'psnet.ahrq.gov' },
  { th: 'humaine', ty: 'site', niveau: 'Approfondissement', genre: 'Guide (PDF)', titre: 'HSE HSG48 : Reducing error and influencing behaviour', d: 'Le guide de référence du HSE pour intégrer les facteurs humains dans la gestion de la sécurité.', url: 'https://books.hse.gov.uk/gempdf/hsg48.pdf', src: 'books.hse.gov.uk' },
  { th: 'humaine', ty: 'video', niveau: 'Découverte', titre: 'The Swiss Cheese Model of Accident Causation', d: "Comment plusieurs barrières imparfaites s'alignent pour laisser passer un accident (en anglais).", id: 'ENHWc6gxVRQ', duree: '5:23' },
  { th: 'humaine', ty: 'video', niveau: 'Découverte', titre: 'Defence in depth : the Swiss Cheese model', d: 'La défense en profondeur et le rôle des facteurs humains et organisationnels (en anglais).', id: 'dQ6os7260Yg', duree: '7:56' },
  { th: 'humaine', ty: 'lecture', niveau: 'Découverte', genre: 'Première lecture', titre: 'Human reliability', d: "Vue d'ensemble des méthodes d'analyse de la fiabilité humaine.", url: 'https://en.wikipedia.org/wiki/Human_reliability', src: 'en.wikipedia.org' },
  { th: 'humaine', ty: 'lecture', niveau: 'Découverte', genre: 'Première lecture', titre: 'THERP', d: "La méthode historique d'estimation des probabilités d'erreur humaine, venue du nucléaire.", url: 'https://en.wikipedia.org/wiki/Technique_for_human_error-rate_prediction', src: 'en.wikipedia.org' },
  { th: 'humaine', ty: 'lecture', niveau: 'Découverte', genre: 'Première lecture', titre: 'Swiss cheese model', d: 'Origine du modèle, défaillances actives et conditions latentes.', url: 'https://en.wikipedia.org/wiki/Swiss_cheese_model', src: 'en.wikipedia.org' },
]

// En-tête de la section
export const EN_TETE_RESSOURCES = {
  surtitre: 'Section 1',
  titre: 'Ressources & Références',
  motCle: 'Références',
  intro: 'Des points d’entrée pour découvrir l’analyse des risques, la prévention des risques et la fiabilité humaine : sites de référence, vidéos courtes, logiciels et premières lectures.',
}

// Phrase d'accroche de chaque thème (cartes de thème)
export const ACCROCHES = {
  analyse: 'Repérer ce qui peut mal tourner : AMDEC, arbres de défaillances, nœud papillon et retours d’accidents.',
  prevention: 'Agir avant l’accident : principes généraux, document unique, normes et protection collective.',
  humaine: 'Comprendre l’erreur humaine et les barrières imparfaites, du modèle de Reason aux méthodes d’évaluation.',
  tous: 'Toutes les ressources des trois thèmes réunies.',
}

// Nom court de chaque type, pour le badge des cartes
export const TYPE_COURT = { site: 'Site', video: 'Vidéo', logiciel: 'Outil', lecture: 'Lecture' }

// Message quand aucune ressource ne correspond
export const AUCUN_RESULTAT = {
  titre: 'Aucune ressource ne correspond',
  avecMot: (mot) => `Rien ne correspond à « ${mot} » avec les filtres choisis. Essayez un autre mot ou élargissez les filtres.`,
  sansMot: 'Aucune ressource de ce thème ne correspond aux types choisis.',
  bouton: 'Effacer les filtres',
}

// Rangée des vidéos et fenêtre de lecture
export const VIDEOS = {
  titre: 'Vidéos à voir',
  intro: 'Des vidéos courtes pour entrer dans le sujet ; elles s’ouvrent ici, sans quitter la page.',
  ouvrirYoutube: 'Ouvrir sur YouTube',
}
