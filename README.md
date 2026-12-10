# MON PIANO — V1

Application web progressive (PWA) de formation musicale en français.

## Fonctionnalités
- Académie : 5 leçons initiales réparties dans les modules 1 à 3.
- Clavier virtuel de 3 octaves, multi-touch, notes affichables.
- Trois timbres synthétisés par Web Audio API : piano (simulation synthétique), orgue et synthétiseur.
- Lecture de la gamme de DO majeur.
- Quiz de reconnaissance des notes avec score.
- Progression enregistrée dans le stockage local du navigateur.
- Service worker pour mise en cache hors ligne après le premier chargement.

## Installation / test
Une PWA doit être servie depuis HTTPS (ou localhost) pour que l'installation et le service worker fonctionnent.
1. Décompresser le dossier.
2. Héberger son contenu sur un service HTTPS (par exemple GitHub Pages ou Netlify).
3. Ouvrir l'adresse dans Chrome Android.
4. Choisir « Installer l'application » ou « Ajouter à l'écran d'accueil ».

Pour tester localement sur ordinateur, lancer un serveur local dans ce dossier, par exemple `python -m http.server 8000`, puis ouvrir `http://localhost:8000`.

## Limites de cette V1
- Les sons sont générés en synthèse audio Web Audio : ce ne sont pas encore des échantillons de piano professionnel.
- Le quiz de notes est un exercice de reconnaissance de hauteur générée; il ne remplace pas encore l'écoute et l'analyse de chansons importées.
- La progression est locale à un navigateur/appareil, sans compte ni synchronisation.
- Le contenu pédagogique est un premier socle : les modules avancés, exercices d'accords, rythmes, improvisation et détection de jeu réel seront développés ensuite.

## V2 — progression conditionnelle
- Chaque leçon possède un test de validation de 10 questions.
- Note minimale : 70 % (au moins 7 bonnes réponses sur 10).
- La leçon suivante reste verrouillée tant que le test précédent n'est pas réussi.
- Les tentatives et validations sont enregistrées localement.
- Les validations manuelles de l'ancienne V1 ne sont pas considérées comme des tests réussis.

## V3 — validation au microphone
- À partir de la leçon 5 (accords), l'étudiant peut utiliser le microphone du téléphone pour faire analyser un accord joué sur un instrument physique.
- Autorisation micro demandée par le navigateur; connexion HTTPS obligatoire.
- Analyse locale en temps réel via Web Audio API; aucun enregistrement ni envoi audio.
- Détection de hauteurs par analyse spectrale et tolérance de justesse.
- Cette détection expérimentale est sensible au bruit, au timbre et à l'accordage; elle doit être testée avec un piano réel avant d'être utilisée comme unique critère de validation d'un examen.


## Version 4 — consolidation
- Le microphone est désormais une condition de validation de la leçon 5 consacrée aux accords. La note théorique seule ne suffit plus à débloquer la suite.
- Détection audio sur plusieurs fenêtres successives, avec stabilité minimale des trois notes.
- Bibliothèque d’accords majeurs et mineurs jouables dans l’application.
- Métronome réglable de 40 à 200 BPM, avec mesures à 2, 3 ou 4 temps.
- Correction du sustain : les notes maintenues sont relâchées lorsque le sustain est désactivé.
- Suivi local des jours de pratique, des validations pratiques et des résultats.
- Cache PWA versionné pour forcer la mise à jour des ressources.

### Limites de l’analyse audio
La reconnaissance d’accords par microphone est expérimentale : elle peut échouer selon le bruit, la réverbération, le timbre et l’accordage. Le contrôle reconnaît les classes de hauteur des notes, pas leur doigté, leur octave exacte, leur rythme ni leur inversion. Il faut tester avec plusieurs téléphones et pianos avant d'utiliser cette fonction comme évaluation certificative.


### Parcours académique étendu
La formation comprend maintenant 10 leçons : repérage du clavier, tons et demi-tons, octaves, gamme majeure, triades, renversements, progression I–IV–V–I, rythme, accompagnement et initiation à l’improvisation. Les leçons 5 à 7 exigent une validation pratique par microphone en plus de l’examen théorique.


## Version 5 — parcours par niveaux
- Débutant : leçons 1 à 4.
- Intermédiaire : leçons 5 à 7, avec validation pratique au microphone en plus de l'examen théorique.
- Avancé : leçons 8 à 10.
- Un niveau est visible mais verrouillé jusqu'à validation du précédent.
- La progression et les résultats restent stockés localement sur l'appareil.
- Le seuil des examens théoriques reste de 70 %.

Note technique : le microphone utilise l'analyse spectrale du navigateur. Les performances dépendent du microphone, de l'instrument, de son accordage et du bruit ambiant. La détection ne remplace pas encore une analyse musicale de niveau studio.
