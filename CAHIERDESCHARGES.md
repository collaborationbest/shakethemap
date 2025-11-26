Cahier des charges - ShakeTheMap
référence cahier des charges : 2.0.0

description du projet : 
L'objectif de ce projet est de construire une plateforme web pour la recherche d'emploi en ligne dans le grand est et le Luxembourg. Ce site permet de faire de la recherche via une map, permet aux chercheurs d'emploi de discuter via la plateforme avec les employeurs.


Listing des fonctionnalités : 



Parcours inscription employeurs

Point de départ : un bouton CTA « Publier une offre » sur la home page
étape 1 - champ demandéees :
Nom de la société
Nom et prénom de la personne de contact
Adresse e-mail
Mot de passe
point de sortie : création d'offre


Parcours inscription employés

point de départ : un bouton CTA "Trouver un travail" sur la home page
formulaire étape 1 - champs demandées : 
nom, prénom, adresse, email, mot de passe
formulaire étape 2 - champs demandées: 
adresse, secteurs (choix multiple), type de notification (email, sms, whatsapp), distance depuis adresse en kilometre
point de sortie : dashboard employé

Parcours création offre 

point d'entrée : après création profil OU depuis bouton sur home page (si déjà connecté) OU depuis dashboard employeur 

formulaire étape 1 - champs demandées : 
établissement
employeur
numéro matricule d'entreprise
adresse
code postal
localité / ville
pays
site web (optionnel)
formulaire étape 2 - champs demandées : 
titre
prénom
nom
email
téléphone
checkbox oui/non "agissez vous en tant qu'intermédiaire pour le recrutement
formulaire étape 3 - champs demandées : 
intitulé du post (champ texte)
nombre de poste à pourvoir
description du poste
contraintes éventuelles liées au poste
formulaire étape 4 - champs demandées : 
choix : Aucune expérience requise vs nombre d'années d'expérience 
si deuxieme choix : nombre d'années d'expérience
date prévue de l'engagement
contrat de travail : CDI, CDD, contrat saisonnier
oui/non : s'agit-il d'un remplacement pour un congé parental
lieu effectif de travail
temps de travail : temps complet / temps partiel / contrat de mission
nombre d'heure par semaine
horaire journalier de travail : matin / après-midi / soir / flexible
régime : normal, posté, week-end, travail de nuit, irrégulier, coupures
Remarque
formulaire étape 5 - champs demandées : 
qualifications
certifications
formations
autres compétences
permis de conduire : moto / auto / camion
autres permis de conduire
oui/non véhicule personnel exigé pour l'exercice de l'emploi
formulaire étape 5 - champs demandées : 
Luxembourgeois : NA, A, B, C
Allemand : NA, A, B, C
francais : NA, A, B, C
Anglais : NA, A, B, C
Autres
basé sur le formulaire : https://www.horesca.lu/annonces

point de sortie : page liste offres 


Parcours complétion profil hors tertiaire :

point d'entrée : quand un utilisateur clique sur "postuler" sur une offre
formulaire étape 1 - champs demandées : 
téléphone
date de naissance
formulaire étape 2 - champs demandées : 
niveau d'expérience (nombrs d'années)
diplome 
compétences (champ texte)
ajout CV
formulaire étape 3 - champs demandées : 
votre parcours
vos motivations
vos points forts
ce que vous recherchez dans votre prochain poste
formulaire étape 4  : 
récapitulatif 
bouton confirmer
point de sortie : retour sur l'offre du point d'entrée + ouverture du modal de confirmation de la postulation


Parcuors complétion profil tertiaire : 

formulaire étape 1 - champs demandées : 
téléphone
date de naissance
formulaire étape 2 - champs demandées : 
disponibilité (immédiate, à partir du, autre)
mobilité (locale, nationale, internationale, télétravail partiel, télétravail total)
formulaire étape 3 - champs demandées : 
niveau d'étude
spécialité
certification professionnelles
formulaire étape 4 - champs demandées : 
expérience totale
derniers postes occupées
domaines d'expériences
formulaire étape 5 - champs demandées : 
compétences clé
logiciels maitrisés
formulaire étape 6 - champs demandées : 
salaire brut
avantage attendu
formulaire étape 7 - champs demandées : 
présentation personnelle
formulaire étape 8 : 
récapitulatif



Recherche job via la map

système map pour les employés, la map affiche les différents jobs présent autour de l'adresse de l'utilisateur
système de filtre par secteur 
système de liste qui affiche les offres présentes sur la partie de la map visible
l'utilisateur peut cliquer sur une offre, il peut y voir des informations de l'offre : 
titre de l'offre, adresse, distance en minute, date de publication, description de l'offre
L'utilisateur peut cliquer sur une offre qui le redirige vers une page propre à l'offre. Cette page contient les infos de l'offre + les infos de l'entreprise 
CTA "postuler"
si utiliasteur non connecté : redirection vers la page de connexion
si utiliasteur connecté / profil non rempli : redirection vers la complétion de profil
si utiliasteur connecté / profil rempli : ouverture du modal d'envoie de candidature

Système de messagerie 
Les employeurs et les employés peuvent échanger par message après qu'un employé décide de postuler à une offre
L'employé peut envoyer un premier message puis sera bloqué tant que l'employeur n'aura pas validé/ouvert la discution
L'employeur peut à tout moment décidé de fermer la discussion 

Système de notification email/sms
Développement d'un système de notification email / sms pour avertir les employés lorsqu'une nouvelle offre correspond aux critères qu'il a rempli lors de l'étape 2 de l'inscription
Les mails et SMS seront personnalisables et modifiables sur brevo par l'équipe de shakethemap 

Homepage et éléments marketing
3 pages : une page home page, une page pour les employeurs, une page pour les employés
une page de chargement
On part de ce qui a déjà été fait + nouvelles modifications :
changer le texte de la page de chargement par "L'emploi en un clique"
enlever les effets scale + mouvement sur les pages
ajouter CTA deux boutons "voir les offres" "déposer une offre"


Dashboard employé :
le dashboard employé doit contenir les widgets suivants : 
- ma recherche
affiche la map + un bouton "voir les offres" design déjà fait mais doit être étiré sur toute la longueur de l'écran
- mes messages
affiche les derniers messages reçus + lien vers la messagerie
- mes candidatures
affiche mes dernières candidatures + lien vers la page mes candidatures
- mes critères de recherche
affiche mes critères de recherche + lien vers la page critère de recherche
- mon profil
affiche ma photo de profil / nom + lien vers la page profil
+ affiche le widget % du profil complété


Page mes candidatures :
Voir ce qui a été fait sur la maquette

Page critère de recherche
Voir ce qui a été fait sur la maquette

Page profil :
Affiche photo / description publique / titre du profil / info ajoutée dans complétion du profil
possibilité de cocher / décocher visibilité par les recruteurs
bouton voir mon profil publique

Pages formation/expériences
pour les profils tertiaires uniquement, voir ce qui a été fait sur maquette


Dashboard employeur
le dashboard employeur doit contenir les widgets suivants : 
- mes alentours
affiche la map + un bouton "voir les candidats à proximité"
- mes messages
affiche les derniers messages reçus + lien vers la messagerie
- mes offres diffusées
affiche dernières offres diffusées + lien vers page mes offres 
- mon profil 
affiche le nom de l'entreprise + lien vers page profil entreprise 

Page mes alentours :
Voir maquette

Page mes messages :
similaire à message employeur, voir maquette

Page mes offres diffusées : 
voir maquette

Page mon profil : 
similaire à profil employeur

Intégration de l'IA
Tous les champs multilignes pourront être amélioré par IA avec un bouton à côté du champ qui modifie le texte 


navbar : 
la barre de navigation pour les employés contient des liens vers dashboard, mon profil, mes candidatures, mes alertes, voir les offres + menu déroulant (déconnexion + mon profil + dashboard)
la barre de navigation pour les employeur contient des liens vers dashboard, mon profil, mes candidatures, mes alertes, voir les offres + menu déroulant (déconnexion + mon profil + dashboard)
la barre de navigation pour les visiteurs contient des liens vers voir les offres, déposer une offre, voir la map


