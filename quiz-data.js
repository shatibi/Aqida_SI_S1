console.log("Chargement des questions...");

const quizData = [
  {
    "question": "Dans le célèbre Hadith de Jibril, lequel de ces éléments fait partie de la définition de l'Ihsan (l'excellence spirituelle) ?",
    "options": [
      "Attester qu'il n'y a de divinité qu'Allah et que Muhammad est Son Messager",
      "Croire en Allah, Ses Anges, Ses Livres, Ses Messagers, au Jour Dernier et au Destin",
      "Adorer Allah comme si tu Le voyais, car si tu ne Le vois pas, Lui te voit",
      "Accomplir la prière, la zakât, le jeûne et le pèlerinage"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Dans le Hadith de Jibril, l'Ihsan est défini comme 'le fait d'adorer Allah comme si tu Le voyais, car si toi tu ne Le vois pas, Lui te voit'. Les autres options sont l'Islam (A et D) et l'Iman (B)."
  },
  {
    "question": "Quelle est la définition terminologique (dans les sciences islamiques) de l'Iman (la foi) selon les savants cités dans le manuel ?",
    "options": [
      "L'affirmation par la langue uniquement (la shahada)",
      "La certitude du cœur uniquement",
      "L'affirmation par la langue, la certitude du cœur et l'action par les membres",
      "L'action par les membres uniquement (les bonnes œuvres)"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Les savants définissent l'Iman comme 'l'affirmation par la langue, la certitude du cœur et l'action par les membres'. C'est une réalité à trois niveaux, non réduite à une simple déclaration verbale ou à un sentiment intérieur."
  },
  {
    "question": "D'après le verset 8 de la sourate Al-Baqara, que dit Allah à propos de ceux qui déclarent 'Nous croyons en Allah et au Jour dernier' sans sincérité ?",
    "options": [
      "Ils sont hypocrites mais restent croyants",
      "En réalité, ils n'y croient pas",
      "Leur foi est faible mais acceptable",
      "Ils seront pardonnés s'ils accomplissent de bonnes actions"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le verset dit : 'Parmi les gens, il y a ceux qui disent : \"Nous croyons en Allah et au Jour dernier !\" tandis qu'en fait, ils n'y croient pas.' Ce verset met en garde contre l'absence de certitude réelle dans le cœur."
  },
  {
    "question": "Quel terme arabe désigne les ramifications de la foi, c'est-à-dire les branches secondaires et les vertus qui découlent des fondements ?",
    "options": [
      "Uṣūl al-Īmān",
      "Furūʿ al-Īmān",
      "Arkān al-Īmān",
      "Qawāʿid al-Īmān"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Furūʿ al-Īmān signifie 'les ramifications de la foi'. Uṣūl al-Īmān sont les fondements (les 6 piliers). Les ramifications incluent des vertus comme la pudeur, la bienfaisance, etc."
  },
  {
    "question": "Parmi les six piliers de la foi, lequel est explicitement décrit comme incluant la croyance au destin, bon ou mauvais ?",
    "options": [
      "La foi aux Livres",
      "La foi au Destin (Al-Qadar)",
      "La foi aux Anges",
      "La foi au Jour Dernier"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Dans le Hadith de Jibril, la foi inclut 'croire au destin, bon ou mauvais' (Al-Qadar). C'est le sixième pilier de la foi."
  },
  {
    "question": "Lequel de ces éléments n'est PAS cité dans le manuel comme l'un des trois outils donnés par Allah pour parvenir à Sa connaissance ?",
    "options": [
      "Al-ʿAql (la raison)",
      "Al-Fiṭra (la prédisposition naturelle)",
      "Al-ʿIlm (la science acquise par l'étude)",
      "Al-Waḥy (la révélation)"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Les trois outils mentionnés sont : 1) Al-Fiṭra, 2) Al-ʿAql, 3) Al-Waḥy. Al-ʿIlm (la science) en est le résultat, mais n'est pas présenté comme un 'outil inné' au même titre."
  },
  {
    "question": "Que signifie étymologiquement le terme ʿAqīda ?",
    "options": [
      "Lier un nœud",
      "La certitude",
      "La prière",
      "La révélation"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : ʿAqīda vient de la racine « ʿaqada » qui signifie « lier un nœud », symbolisant la fermeté et la solidité de la croyance."
  },
  {
    "question": "Concernant la Fiṭra, que dit le Prophète ﷺ à propos de l'enfant à sa naissance ?",
    "options": [
      "Il naît sur la religion de ses parents",
      "Il naît selon la fiṭra, puis ses parents l'influencent vers le judaïsme, le christianisme, etc.",
      "Il naît sans aucune inclination religieuse",
      "Il naît musulman uniquement si ses parents le sont"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le hadith dit : 'Tout enfant naît selon la fiṭra, ce sont ensuite ses parents qui en font un Juif, un Chrétien ou un Zoroastrien.' La fiṭra est une disposition innée vers le monothéisme."
  },
  {
    "question": "Dans la démonstration rationnelle de l'existence d'Allah, quelle hypothèse sur l'origine de l'univers est rejetée par le 'principe de causalité' (sababiyya) ?",
    "options": [
      "L'univers a été créé par une cause extérieure",
      "L'univers s'est auto-créé",
      "L'univers est incréé (azali)",
      "L'univers a été créé à partir du néant"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le principe de causalité stipule que toute chose a une cause. L'idée que l'univers se soit 'auto-créé' viole ce principe, car cela supposerait qu'une chose existe avant d'exister."
  },
  {
    "question": "Le Tawḥīd dans la théologie islamique comprend trois axes. Lesquels ?",
    "options": [
      "Unicité dans l'adoration, dans la seigneurie, dans les noms et attributs",
      "Unicité dans Son entité (Dhāt), dans Ses attributs (Ṣifāt), dans Ses actions (Afʿāl)",
      "Unicité dans la création, dans la providence, dans la législation",
      "Unicité dans la parole, dans l'action, dans l'intention"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le Tawḥīd est présenté dans le manuel comme l'unicité dans : 1) Dhāt (entité), 2) Ṣifāt (attributs), 3) Afʿāl (actions)."
  },
  {
    "question": "Parmi ces attributs d'Allah, lequel est cité dans le Coran comme un attribut ambigu (ṣifāt khabariyya) nécessitant une croyance sans assimilation aux créatures ?",
    "options": [
      "Al-ʿAlīm (Le Savant)",
      "Al-Qadīm (L'Éternel sans début)",
      "Al-Yad (La Main)",
      "Al-Ḥayy (Le Vivant)"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Al-Yad (la Main) est un attribut mentionné dans le Coran (ex : 'la main d'Allah est au-dessus de leurs mains'). Il fait partie des ṣifāt khabariyya, dont le 'comment' nous est inconnu."
  },
  {
    "question": "Quelle est la position du Tafwīḍ concernant les attributs ambigus d'Allah ?",
    "options": [
      "Les interpréter métaphoriquement (ex : 'main' = puissance)",
      "Croire en leur réalité sans chercher le 'comment' ni les assimiler aux créatures",
      "Les nier purement et simplement car ils sont incompatibles avec la transcendance",
      "Les comprendre littéralement, car Allah a une main comme les créatures"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le Tafwīḍ consiste à 's'en remettre' à Allah quant à la modalité de ces attributs. On y croit sans les interpréter (ta'wīl) ni les assimiler (tashbīh)."
  },
  {
    "question": "Quel nom d'Allah est directement cité dans le Verset de la Lumière (Sourate An-Nūr, v.35) : 'Allah est la lumière des cieux et de la terre' ?",
    "options": [
      "An-Nūr",
      "Al-Hādī",
      "Al-Bāṭin",
      "Al-Ẓāhir"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Le verset commence par 'Allāhu nūru s-samāwāti wa-l-arḍ', ce qui fait d'An-Nūr (La Lumière) un des noms d'Allah."
  },
  {
    "question": "Quel ange est chargé de souffler dans le Clairon (Ṣūr) au Jour de la Résurrection ?",
    "options": [
      "Jibrīl",
      "Mīkāʾīl",
      "Isrāfīl",
      "Malak al-Mawt (l'ange de la mort)"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Isrāfīl est l'ange chargé de souffler dans le Ṣūr pour annoncer la Fin du Monde et la Résurrection."
  },
  {
    "question": "De quelle matière les Anges ont-ils été créés, selon un ḥadīth rapporté par Muslim ?",
    "options": [
      "D'argile",
      "De lumière",
      "De feu sans fumée",
      "D'eau"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le hadith dit : 'Les anges ont été créés de la lumière, les jinns du feu sans fumée et Adam de ce qui vous a été décrit (l'argile).'"
  },
  {
    "question": "Quelle fonction principale est attribuée à l'ange Mīkāʾīl dans les textes ?",
    "options": [
      "Transmettre la révélation aux prophètes",
      "Gérer la pluie et la végétation",
      "Recueillir les âmes des défunts",
      "Être le gardien de l'Enfer"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Mīkāʾīl est chargé de la pluie et de la végétation. Jibrīl transmet la révélation, Malak al-Mawt recueille les âmes, et Malik garde l'Enfer."
  },
  {
    "question": "Les Anges possèdent-ils un libre arbitre comparable à celui des humains ?",
    "options": [
      "Oui, ils choisissent librement d'obéir ou de désobéir",
      "Non, ils n'ont pas de libre arbitre et n'ont aucune capacité de désobéissance",
      "Oui, mais uniquement pour les décisions mineures de leur existence",
      "Non, mais ils peuvent désobéir s'ils le souhaitent, bien qu'ils ne le fassent jamais"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Les Anges sont créés sans libre arbitre ; ils n'ont qu'une nature à obéir aux ordres d'Allah. Ils ne peuvent pas désobéir."
  },
  {
    "question": "D'après le tableau comparatif entre Hommes, Anges et Jinns, quel est le point commun exclusif aux Hommes et aux Jinns ?",
    "options": [
      "Ils sont créés à partir de feu",
      "Ils peuplent le monde invisible uniquement",
      "Ils sont doués de libre arbitre et auront un jugement",
      "Ils n'ont pas de genre"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Le tableau indique que seuls les Hommes et les Jinns sont 'doués de libre arbitre' et auront un 'jugement'. Les Anges n'ont pas de libre arbitre."
  },
  {
    "question": "Dans quelle sourate trouve-t-on le récit de Jinns ayant écouté la récitation du Coran et ayant immédiatement cru ?",
    "options": [
      "Sourate Al-Jinn",
      "Sourate Al-Insān",
      "Sourate An-Nās",
      "Sourate Al-Falaq"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : La sourate Al-Jinn raconte comment un groupe de Jinns a entendu le Coran et a cru, puis est retourné avertir son peuple."
  },
  {
    "question": "Que signifie, dans la foi aux Livres, le fait que le Coran est la dernière Révélation ?",
    "options": [
      "Il confirme simplement les livres précédents sans les modifier",
      "Il abroge les lois précédentes et prévaut sur elles",
      "Il est identique dans le fond à la Torah et l'Évangile",
      "Il n'est valable que pour la nation arabe"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le Coran est la dernière révélation, il 'abroge (nāsikh) toutes les révélations précédentes' et prévaut sur elles. Il est universel et intemporel."
  },
  {
    "question": "Quel terme désigne le fait d'associer à Allah une autre divinité dans l'adoration ?",
    "options": [
      "Kufr",
      "Shirk",
      "Nifāq",
      "Fisq"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le Shirk (polythéisme) vient de la racine 'sh-r-k' signifiant 'partager' ou 'associer'. C'est le fait d'associer à Allah un autre dans l'adoration. C'est le péché impardonnable s'il n'est pas repenti avant la mort."
  },
  {
    "question": "Selon le manuel, quelle est la preuve rationnelle avancée pour rejeter l'idée de deux divinités ?",
    "options": [
      "La perfection ne peut être double",
      "Cela causerait un conflit et un désordre dans l'univers",
      "Les textes saints l'interdisent explicitement",
      "L'esprit humain ne peut concevoir qu'un seul Dieu"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le Coran dit : 'S'il y avait dans le ciel et la terre des divinités autre qu'Allah, tous deux seraient certes dans le désordre.' (Al-Anbiyā', 22). La raison conçoit que deux volontés suprêmes entraîneraient conflit et chaos."
  },
  {
    "question": "Parmi les noms d'Allah, lequel signifie 'Le Premier sans début, Le Dernier sans fin' ?",
    "options": [
      "Al-Awwal, Al-Ākhir",
      "Al-Qadīm, Al-Bāqī",
      "Al-Ẓāhir, Al-Bāṭin",
      "Al-Mu'akhkhir, Al-Muqaddim"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Al-Awwal (Le Premier) et Al-Ākhir (Le Dernier) sont deux des plus beaux noms d'Allah, indiquant qu'Il n'a ni commencement ni fin."
  },
  {
    "question": "D'après le verset coranique, que subsistera après la disparition de toute la création ?",
    "options": [
      "Le Trône d'Allah",
      "La Face (Wajh) de ton Seigneur",
      "Les Âmes des croyants",
      "Les Livres révélés"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : 'Tout ce qui est sur elle [la terre] doit disparaître, [Seule] subsistera La Face de ton Seigneur, plein de majesté et de noblesse.' (Ar-Rahmān, 26-27)."
  },
  {
    "question": "Quel attribut d'Allah est défini comme 'la science absolue et globale' qui engloute toute chose passée, présente, future, apparente et cachée ?",
    "options": [
      "Al-Ḥakīm",
      "Al-ʿAlīm",
      "As-Samīʿ",
      "Al-Khabīr"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Al-ʿAlīm (Le Très-Savant) possède une science (ʿIlm) absolue. Al-Ḥakīm est Le Sage, As-Samīʿ Celui qui entend tout, Al-Khabīr Le Parfaitement Informé."
  },
  {
    "question": "Lequel de ces versets est cité comme preuve textuelle de l'unicité d'Allah dans Sa seigneurie (rubūbiyya) ?",
    "options": [
      "'Dis : Allah est Unique' (Al-Ikhlāṣ, 1)",
      "'Qui vous attribue de la nourriture du ciel et de la terre ? … Ils diront : Allah.' (Yūnus, 31)",
      "'Il n'y a rien qui Lui ressemble' (Ash-Shūrā, 11)",
      "'Allah est la lumière des cieux et de la terre' (An-Nūr, 35)"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le verset de Yūnus 31 est une preuve de l'unicité dans la seigneurie (tawḥīd ar-rubūbiyya) : il montre que même les polythéistes reconnaissent qu'Allah est le Pourvoyeur, le Créateur."
  },
  {
    "question": "Selon la croyance musulmane, que se passe-t-il si un seul des six piliers de la foi est rejeté ?",
    "options": [
      "La foi est incomplète mais reste valide",
      "Cela remet en question le statut de musulman de la personne",
      "Seule la foi en Allah est essentielle, les autres sont secondaires",
      "Cela dépend de l'intention de la personne"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le manuel indique clairement : 'Si l'un d'eux manque, cela remet en question notre statut de musulman. Il est obligatoire d'attester foi des six.'"
  },
  {
    "question": "Quelle est la fonction principale de l'ange Jibrīl ?",
    "options": [
      "Gérer les épreuves des prophètes",
      "Transmettre la révélation (waḥy) aux prophètes",
      "Enregistrer les bonnes actions",
      "Protéger les croyants du mal"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Jibrīl est 'l'Esprit fidèle' (Ar-Rūḥ al-Amīn) chargé d'apporter la révélation divine aux prophètes, notamment le Coran au Prophète Muhammad ﷺ."
  },
  {
    "question": "Comment s'appellent les deux anges qui interrogent le défunt dans la tombe ?",
    "options": [
      "Hārūt et Mārūt",
      "Munkar et Nakīr",
      "Isrāfīl et Izrāʾīl",
      "Muʿaqqibāt et Ḥafaẓa"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Munkar et Nakīr sont les deux anges qui interrogent le mort dans sa tombe sur sa foi : 'Qui est ton Seigneur ? Quelle est ta religion ? Qui est ton prophète ?'"
  },
  {
    "question": "Quel est le nombre approximatif d'ailes de l'ange Jibrīl selon un hadith ?",
    "options": [
      "2",
      "4",
      "600",
      "1000"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Un hadith rapporté par Ahmad dit : 'Jibrīl a 600 ailes et chacune d'entre elles couvre l'horizon.'"
  },
  {
    "question": "Quelle caractéristique physique les Anges peuvent-ils prendre selon les textes ?",
    "options": [
      "Uniquement leur forme angélique originelle",
      "Uniquement la forme humaine",
      "La forme humaine ou animale",
      "La forme humaine, et parfois avec des ailes visibles"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Les Anges peuvent prendre forme humaine (comme Jibrīl venu à Maryam ou au Prophète ﷺ). Parfois, ils gardent des ailes (Jibrīl vu par le Prophète ﷺ remplissant l'horizon)."
  },
  {
    "question": "Quel ange est nommé 'gardien de l'Enfer' dans le Coran ?",
    "options": [
      "Mālik",
      "Radwān",
      "Zabāniya",
      "Isrāfīl"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Mālik est le gardien de l'Enfer. Les Zabāniya sont les anges gardiens/châtieurs de l'Enfer sous ses ordres. Radwān est le gardien du Paradis."
  },
  {
    "question": "D'après le Coran, que font les anges ḥamala al-ʿarsh (porteurs du Trône) ?",
    "options": [
      "Ils chantent les louanges d'Allah",
      "Ils portent le Trône divin",
      "Ils enregistrent les actions des humains",
      "Ils protègent les prophètes"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ils sont les 'porteurs du Trône' (ḥamala al-ʿarsh) et seront au nombre de huit au Jour Dernier (Al-Ḥāqqa, 17)."
  },
  {
    "question": "Quelle action attire particulièrement les Anges dans un lieu, selon un hadith ?",
    "options": [
      "La richesse et le luxe",
      "La lecture et l'étude du Coran",
      "Le silence et la méditation",
      "Les parfums et l'encens"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Un hadith dit : '...les gens se réunissent dans une maison d'Allah pour réciter le Livre d'Allah et l'étudier... les anges les entourent...' (Muslim)."
  },
  {
    "question": "Les Jinns sont créés à partir de :",
    "options": [
      "Lumière",
      "Feu sans fumée",
      "Argile sèche",
      "Eau"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Un hadith précise : 'Les jinns ont été créés du feu sans fumée' (Muslim). Les anges de lumière, l'homme d'argile."
  },
  {
    "question": "Parmi les Jinns, y a-t-il des croyants et des non-croyants ?",
    "options": [
      "Non, tous les Jinns sont mécréants",
      "Oui, certains ont cru au message du Prophète ﷺ",
      "Non, ils sont tous neutres, sans religion",
      "Oui, mais seuls ceux qui sont visibles peuvent croire"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le Coran (sourate Al-Jinn) mentionne des Jinns croyants et d'autres mécréants. Le Prophète ﷺ a été envoyé aux deux communautés (humains et jinns)."
  },
  {
    "question": "Quel est le premier pilier de la foi énuméré dans le manuel ?",
    "options": [
      "La foi aux Anges",
      "La foi en Allah",
      "La foi aux Livres",
      "La foi aux Messagers"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le premier et plus fondamental pilier est 'La foi en Allah', base de tous les autres."
  },
  {
    "question": "Que signifie linguistiquement le mot 'Īmān' ?",
    "options": [
      "Soumission",
      "Sécurité, confiance",
      "Certitude",
      "Action"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : 'Īmān' vient de la racine 'a-ma-na' qui évoque la sécurité (amān), la confiance (amāna). Le croyant (muʾmin) est celui qui est en sécurité par sa foi."
  },
  {
    "question": "Quel ḥadīth est cité pour montrer que la foi peut augmenter et diminuer ?",
    "options": [
      "'La foi est soixante-dix et quelques branches...'",
      "'La foi s'use dans le cœur comme le vêtement s'use...'",
      "'Aucun de vous ne sera croyant jusqu'à ce qu'il m'aime...'",
      "'La pudeur fait partie de la foi...'"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le hadith dit : 'La foi s'use dans le cœur à l'instar du vêtement qui s'use. Demandez donc à Allah de renouveler votre foi.' Il montre la fluctuation de la foi."
  },
  {
    "question": "Selon le Coran, qui sont 'les gens pieux' (al-muttaqūn) évoqués en début de sourate Al-Baqara ?",
    "options": [
      "Ceux qui jeûnent tout le temps",
      "Ceux qui croient en l'invisible (al-ghayb)",
      "Ceux qui dépensent tout leur argent",
      "Ceux qui parlent peu"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : '...c'est un guide pour les gens pieux, qui ont foi en l'imperceptible (al-ghayb)...' (Al-Baqara, 2-3). La foi en l'invisible est la première caractéristique."
  },
  {
    "question": "Quel est l'objectif principal des Livres révélés selon le manuel ?",
    "options": [
      "Raconter l'histoire des prophètes",
      "Guider l'homme vers son Seigneur et vers le bonheur ici-bas et dans l'au-delà",
      "Donner des lois pénales détaillées",
      "Servir de preuve dans les débats théologiques"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Les Livres ont pour but de guider l'homme vers Allah et vers une vie droite menant au bonheur éternel."
  },
  {
    "question": "Quel livre a été révélé au prophète Dāwūd (David) ?",
    "options": [
      "La Torah (At-Tawrāt)",
      "Les Psaumes (Az-Zabūr)",
      "L'Évangile (Al-Injīl)",
      "Les Feuillets (As-Ṣuḥuf)"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Az-Zabūr (les Psaumes) ont été révélés à Dāwūd. La Torah à Mūsā, l'Évangile à ʿĪsā, les Ṣuḥuf à Ibrāhīm."
  },
  {
    "question": "Quelle est la différence majeure entre le Coran et les Livres précédents concernant leur préservation ?",
    "options": [
      "Le Coran est plus court",
      "Le Coran est en arabe, les autres en hébreu",
      "Le Coran est préservé, les autres ont été falsifiés",
      "Le Coran contient des lois, les autres seulement des récits"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Le Coran est 'préservé' (maḥfūẓ) par Allah, tandis que les Livres précédents ont été 'falsifiés et modifiés par l'Homme avec le temps'."
  },
  {
    "question": "Que doit faire le musulman s'il entend un verset du Coran qui semble contredire un autre texte ?",
    "options": [
      "Rejeter l'un des deux",
      "Croire que les deux sont vrais et chercher la conciliation savante",
      "Préférer le hadith au Coran",
      "Ignorer le verset jusqu'à clarification"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le manuel insiste : 'Croire au Coran signifie croire en l'ensemble des informations qu'il contient. Quiconque rejettera un verset aura rejeté l'ensemble du Coran.'"
  },
  {
    "question": "Quel exemple de différence dogmatique entre le Coran et les autres Livres est mentionné ?",
    "options": [
      "L'interdiction du porc",
      "L'unicité de Dieu contre la Trinité",
      "L'obligation de la prière",
      "L'histoire du déluge"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Parmi les exemples cités : 'L’unicité de Dieu et la trinité' — le Coran affirme l'unicité stricte, tandis le christianisme actuel enseigne la Trinité."
  },
  {
    "question": "Que signifie 'an-nāsikh wa-l-mansūkh' dans le contexte des Livres révélés ?",
    "options": [
      "Les histoires véridiques et les paraboles",
      "L'abrogeant et l'abrogé",
      "Le clair et l'ambigu",
      "Le global et le détaillé"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le Coran est 'nāsikh' (abrogeant) des lois précédentes. Il prévaut sur les révélations antérieures, les abrogeant dans leur législation."
  },
  {
    "question": "Quelle est l'attitude du musulman envers les Livres précédents aujourd'hui ?",
    "options": [
      "Il les suit intégralement",
      "Il les rejette complètement car tous sont falsifiés",
      "Il croit en leur origine divine mais suit uniquement le Coran",
      "Il ne s'y intéresse pas"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Le musulman croit que la Torah, l'Évangile, etc., étaient à l'origine des révélations d'Allah, mais que leurs versions actuelles sont altérées. Il ne suit que le Coran."
  },
  {
    "question": "Quel verset met en garde contre le fait de croire en une partie du Livre et d'en rejeter une autre ?",
    "options": [
      "Al-Baqara, v.85",
      "Al-Baqara, v.183",
      "Al-Ḥadīd, v.3",
      "An-Nisāʾ, v.136"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Al-Baqara, v.85 : 'Croyez-vous donc en une partie du Livre et rejetez-vous le reste ?...'"
  },
  {
    "question": "Quel est le statut de celui qui rejette l'origine divine d'un seul Livre révélé ?",
    "options": [
      "Son islam reste valide",
      "Il est considéré comme non-croyant (kāfir)",
      "Il est simplement en erreur (ḍāll)",
      "Cela dépend du Livre en question"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le manuel dit : 'Celui qui rejetterait l'origine divine de ne serait-ce qu'un livre serait considéré comme non-croyant.' C'est un pilier de la foi."
  },
  {
    "question": "Le Coran est révélé à :",
    "options": [
      "Un peuple particulier (les Arabes)",
      "L'humanité entière",
      "Les musulmans seulement",
      "Les gens du Livre seulement"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Contrairement aux Livres précédents (révélés pour un peuple particulier), le Coran est 'révélé à l'Humanité entière' et est 'intemporel'."
  },
  {
    "question": "Le verset coranique 'قُلْ هُوَ اللَّهُ أَحَدٌ' - 'Dis : Il est Allah, Unique' - ouvre la sourate Al-Ikhlāṣ. Selon le tafsīr d'Ibn Kathīr, pourquoi cette sourate équivaut-elle au tiers du Coran ?",
    "options": [
      "A) Parce qu'elle contient tous les noms d'Allah",
      "B) Parce qu'elle résume l'ensemble de la doctrine du Tawḥīd",
      "C) Parce qu'elle fut révélée en réponse aux polythéistes qui demandaient la généalogie d'Allah",
      "D) Parce qu'elle contient à la fois des lois, des récits et des promesses"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le Prophète ﷺ a dit (rapporté par Al-Bukhārī) : 'La sourate 'Dis : Il est Allah, Unique' équivaut au tiers du Coran.' Ibn Kathīr explique qu'elle contient les trois types de Tawḥīd : Seigneurie, Adoration, et Noms et Attributs, couvrant ainsi l'essentiel de la croyance."
  },
  {
    "question": "Parmi les attributs d'Allah, 'Al-Wāḥid' (L'Unique) et 'Al-Aḥad' (L'Un) apparaissent dans le Coran. Quelle est la nuance subtile entre ces deux noms selon les savants de la langue arabe ?",
    "options": [
      "A) Al-Wāḥid désigne l'unicité numérique, Al-Aḥad l'unicité essentielle et indivisible",
      "B) Al-Aḥad désigne l'unicité dans la seigneurie, Al-Wāḥid dans l'adoration",
      "C) Ils sont parfaitement synonymes sans aucune nuance",
      "D) Al-Aḥad est utilisé pour les créatures, Al-Wāḥid pour le Créateur"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Les linguistes expliquent qu'Al-Aḥad insiste sur l'unicité absolue, l'indivisibilité et l'incomparabilité, tandis qu'Al-Wāḥid peut inclure l'idée d'unité numérique. Al-Aḥad est plus exclusif et ne s'applique qu'à Allah dans le Coran."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ décrit la descente d'Allah au dernier tiers de la nuit dit : 'يَنْزِلُ رَبُّنَا تَبَارَكَ وَتَعَالَى كُلَّ لَيْلَةٍ إِلَى السَّمَاءِ الدُّنْيَا'. Comment les savants sunnites comprennent-ils cette 'descente' ?",
    "options": [
      "A) Une descente physique comme celle des créatures",
      "B) Une métaphore pour l'exaucement des invocations",
      "C) Une descente réelle qui convient à Sa majesté, sans comment et sans ressemblance",
      "D) Une allégorie pour la proximité de Sa miséricorde"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Les sunnites croient à la réalité de cette descente comme affirmée dans le ḥadīth authentique, mais sans chercher à comprendre le 'comment' (bila kayf), sans l'assimiler aux descentes des créatures, et sans nier l'attribut."
  },
  {
    "question": "Concernant les noms d'Allah, le ḥadīth authentique rapporté par Al-Bukhārī et Muslim dit : 'إِنَّ لِلَّهِ تِسْعَةً وَتِسْعِينَ اسْمًا' - 'Allah a quatre-vingt-dix-neuf noms'. Quel est le statut de celui qui les mémorise et les comprend selon ce ḥadīth ?",
    "options": [
      "A) Il entrera au Paradis sans jugement",
      "B) Il sera protégé de l'Enfer",
      "C) Il entrera au Paradis",
      "D) Il aura l'intercession du Prophète ﷺ"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Le ḥadīth complet dit : 'Allah a quatre-vingt-dix-neuf noms, cent moins un. Quiconque les énumère (ḥṣāhā) entrera au Paradis.' 'Les énumérer' signifie ici : les mémoriser, les comprendre, y croire, et invoquer Allah par eux."
  },
  {
    "question": "Le verset 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ' établit deux principes fondamentaux de la croyance sunnite. Lesquels ?",
    "options": [
      "A) La négation de toute ressemblance (At-Tanzīh) et la confirmation des attributs (Al-Ithbāt)",
      "B) La négation de tous les attributs (At-Taʿṭīl) et l'affirmation de l'existence",
      "C) L'assimilation (At-Tashbīh) et la transcendance",
      "D) La métaphore et le littéralisme"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Ce verset (Ash-Shūrā, 11) combine : 1) La négation de toute ressemblance (Laysa ka-mithlihi shayʾ), 2) La confirmation des attributs d'audition et de vue (As-Samīʿ, Al-Baṣīr). C'est la position médiane entre l'assimilation et la négation totale."
  },
  {
    "question": "Parmi les anges, 'Munkar' et 'Nakīr' interrogent le défunt dans la tombe. D'après le ḥadīth rapporté par At-Tirmidhī et authentifié, de quelle couleur sont-ils et que signifient leurs noms ?",
    "options": [
      "A) Blancs - leurs noms signifient 'le Reconnu' et 'l'Approuvé'",
      "B) Noirs aux yeux bleus - leurs noms signifient 'le Méconnu' et 'le Renié'",
      "C) Vert lumineux - 'les Questionneurs'",
      "D) Sans couleur définie - 'les Scribes'"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le ḥadīth décrit : 'deux anges noirs aux yeux bleus, l'un appelé Munkar et l'autre Nakīr'. Leurs noms signifient 'le Méconnu, l'Étrange' (car leur apparence est terrible) et 'le Renié, le Niant' (car ils font renier aux mécréants leur foi)."
  },
  {
    "question": "Concernant la foi au Destin (Al-Qaḍāʾ wa-l-Qadar), quel ḥadīth célèbre définit la foi comme incluant 'الإيمان بالقدر خيره وشره' - 'la foi au destin, son bien et son mal' ?",
    "options": [
      "A) Ḥadīth de Jibrīl rapporté par Muslim",
      "B) Ḥadīth des anges scribes rapporté par Al-Bukhārī",
      "C) Ḥadīth de l'aube et du crépuscule rapporté par At-Tirmidhī",
      "D) Ḥadīth de la descente divine rapporté par Muslim"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : C'est dans le ḥadīth de Jibrīl (rapporté par Muslim) que le Prophète ﷺ inclut la croyance au destin, bon ou mauvais, parmi les piliers de la foi. C'est le sixième pilier."
  },
  {
    "question": "L'attribut divin 'Al-ʿAzīz' est souvent traduit par 'Le Tout-Puissant'. Quelle est sa signification complète selon les exégètes ?",
    "options": [
      "A) Celui qui est Puissant et Invincible",
      "B) Celui qui est Puissant, Sage, et Vainqueur",
      "C) Celui qui est Puissant, Noble, et Invincible",
      "D) Celui qui est Puissant et Miséricordieux"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Al-ʿAzīz combine plusieurs sens : 1) Celui qui est fort et invincible, 2) Celui qui est noble et élevé, 3) Celui qui est rare et précieux. Il est souvent associé à Al-Ḥakīm (Le Sage) dans le Coran."
  },
  {
    "question": "Le verset 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنْتُمْ' - 'Et Il est avec vous où que vous soyez' (Al-Ḥadīd, 4) fait référence à :",
    "options": [
      "A) La présence physique d'Allah partout",
      "B) La présence par Sa science, Son ouïe, Sa vue et Sa puissance",
      "C) La présence par Son essence dans toute chose",
      "D) Une présence métaphorique et symbolique"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Les sunnites comprennent ce verset comme signifiant la présence d'Allah par Sa science, Son ouïe, Sa vue, Sa puissance et Sa domination, et non par Son essence qui est élevée au-dessus du Trône. C'est la doctrine de la 'Maʿiyya' (compagnie divine) sans assimilation."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'لاَ تَزَالُ جَهَنَّمُ يُلْقَى فِيهَا وَتَقُولُ هَلْ مِنْ مَزِيدٍ' - 'L'Enfer ne cessera de recevoir des gens et dira : Y a-t-il encore plus ?' - jusqu'à ce qu'Allah y mette Son pied. Comment comprendre 'Son pied' selon la croyance sunnite ?",
    "options": [
      "A) Un pied physique comme celui des créatures",
      "B) Une métaphore pour le châtiment ultime",
      "C) Un attribut réel qui convient à Sa majesté, sans assimilation",
      "D) Une expression symbolique pour la souveraineté"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Les sunnites croient à la réalité de cet attribut mentionné dans le ḥadīth authentique, mais sans le comparer aux pieds des créatures, sans lui donner un 'comment', et en affirmant qu'Allah n'a pas de membres comme les nôtres."
  },
  {
    "question": "Parmi les anges, 'Isrāfīl' est chargé de souffler dans le Clairon (Aṣ-Ṣūr). Selon les récits islamiques, combien de fois soufflera-t-il ?",
    "options": [
      "A) Une seule fois pour la Fin du Monde",
      "B) Deux fois : une pour la mort de toute chose, une pour la résurrection",
      "C) Trois fois : avertissement, mort, résurrection",
      "D) Quatre fois pour les quatre étapes du Jugement"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : D'après les ḥadīths authentiques, Isrāfīl soufflera deux fois : 1) Le premier souffle (Nafkhat al-Fazaʿ) causera la mort de toute créature, 2) Le second souffle (Nafkhat al-Baʿth) provoquera la résurrection."
  },
  {
    "question": "Le concept de 'Al-ʿAql' (la raison) dans l'Islam est défini par Al-Jurjānī dans 'At-Taʿrīfāt' comme :",
    "options": [
      "A) 'Une substance spirituelle qu'Allah a créée unie au corps humain'",
      "B) 'La faculté par laquelle les vérités des choses sont comprises'",
      "C) 'La lumière dans le cœur permettant de distinguer le vrai du faux'",
      "D) Toutes ces définitions sont données par Al-Jurjānī"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Jurjānī mentionne plusieurs définitions de la raison dans son dictionnaire théologique : comme substance spirituelle, comme faculté de compréhension, et comme lumière du discernement. Ces définitions se complètent."
  },
  {
    "question": "Le verset 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ' - 'Allah est la Lumière des cieux et de la terre' (An-Nūr, 35) est suivi d'une parabole célèbre. Comment les savants sunnites comprennent-ils cette 'Lumière' ?",
    "options": [
      "A) Une lumière physique comme celle du soleil",
      "B) La lumière de la guidance et de la connaissance",
      "C) Un attribut réel qui convient à Sa majesté, différent des lumières créées",
      "D) Une métaphore pour la clarté de la révélation"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Les sunnites croient qu'An-Nūr est un des noms d'Allah, et que Sa lumière est un attribut réel, mais différent essentiellement des lumières créées. Elle n'est pas physique, mais elle guide les cœurs et illumine les cieux et la terre."
  },
  {
    "question": "Concernant la préservation du Coran, quel verset affirme : 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ' - 'En vérité c'est Nous qui avons fait descendre le Rappel, et c'est Nous qui en sommes gardien' ?",
    "options": [
      "A) Al-Ḥijr, verset 9",
      "B) Al-Baqara, verset 2",
      "C) Al-Furqān, verset 1",
      "D) Yūnus, verset 37"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Ce verset (Al-Ḥijr, 9) est la preuve textuelle principale de la préservation divine du Coran contre toute altération, contrairement aux Livres précédents."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'يَخْرُجُ مِنَ النَّارِ مَنْ قَالَ لاَ إِلَهَ إِلاَّ اللَّهُ' - 'Sortira de l'Enfer quiconque a dit : Il n'y a de divinité qu'Allah' - est souvent cité concernant :",
    "options": [
      "A) La foi suffit sans les actions",
      "B) L'intercession (Ash-Shafāʿa) pour les pécheurs croyants",
      "C) La sortie des polythéistes de l'Enfer",
      "D) Le pardon automatique de tous les péchés"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce ḥadīth fait partie des preuves de l'intercession du Prophète ﷺ et des croyants pour les pécheurs de la Umma. Ils sortiront de l'Enfer après y avoir été châtiés pour leurs péchés, grâce à leur foi et à l'intercession."
  },
  {
    "question": "L'attribut divin 'Al-Karīm' apparaît dans le Coran. Selon Ibn Al-Qayyim, quelles sont les deux principales significations de ce nom ?",
    "options": [
      "A) Le Donateur et le Pardonneur",
      "B) Le Noble et le Généreux",
      "C) Le Puissant et le Sage",
      "D) Le Vivant et l'Éternel"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Al-Karīm combine : 1) La noblesse essentielle (Al-ʿIẓza), 2) La générosité constante (Al-Jūd). Allah est Noble dans Son essence et Généreux dans Ses dons et Son pardon."
  },
  {
    "question": "Le verset 'وَإِن مِّن شَيْءٍ إِلَّا عِندَنَا خَزَائِنُهُ وَمَا نُنَزِّلُهُ إِلَّا بِقَدَرٍ مَّعْلُومٍ' - 'Il n'est rien dont Nous ne disposions les réserves. Et Nous ne le faisons descendre que selon une mesure bien déterminée' (Al-Ḥijr, 21) se rapporte à :",
    "options": [
      "A) La science divine qui embrasse toute chose",
      "B) La providence divine et la mesure (Al-Qadar)",
      "C) Les trésors matériels des cieux et de la terre",
      "D) La révélation graduelle du Coran"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce verset illustre le concept du Qadar (la mesure divine) : toute chose arrive selon une mesure précise, des réserves connues d'Allah seul, et est descendue (créée, accordée) avec une sagesse et une quantité déterminées."
  },
  {
    "question": "Le ḥadīth rapporté par Abū Dāwūd et authentifié où le Prophète ﷺ dit : 'أَعْدَدْتُ لِعِبَادِي الصَّالِحِينَ مَا لاَ عَيْنٌ رَأَتْ وَلاَ أُذُنٌ سَمِعَتْ وَلاَ خَطَرَ عَلَى قَلْبِ بَشَرٍ' - 'J'ai préparé pour Mes serviteurs pieux ce qu'aucun œil n'a vu...' est un :",
    "options": [
      "A) Ḥadīth qudsī (parole divine rapportée par le Prophète)",
      "B) Ḥadīth nabawī (parole prophétique)",
      "C) Ḥadīth mawḍūʿ (fabriqué)",
      "D) Ḥadīth ḥasan (bon)"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : C'est un ḥadīth qudsī (parole d'Allah rapportée par le Prophète ﷺ) authentique. Il décrit les délices inimaginables du Paradis, soulignant que même l'imagination humaine ne peut les concevoir."
  },
  {
    "question": "Parmi les noms d'Allah, 'Ar-Raḥmān' et 'Ar-Raḥīm' dérivent de la même racine (R-Ḥ-M). Quelle est la différence principale selon les savants ?",
    "options": [
      "A) Ar-Raḥmān : Miséricorde générale pour toutes les créatures ; Ar-Raḥīm : Miséricorde spéciale pour les croyants",
      "B) Ar-Raḥmān : Miséricorde dans l'au-delà ; Ar-Raḥīm : Miséricorde ici-bas",
      "C) Ar-Raḥmān : Attribut de l'essence ; Ar-Raḥīm : Attribut de l'action",
      "D) Ar-Raḥmān et Ar-Raḥīm sont parfaitement synonymes"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : La différence la plus répandue : Ar-Raḥmān désigne la miséricorde générale qui englobe tous les êtres (croyants et mécréants), tandis qu'Ar-Raḥīm désigne la miséricorde spéciale et éternelle réservée aux croyants."
  },
  {
    "question": "Le verset 'وَمَا تَشَاءُونَ إِلَّا أَن يَشَاءَ اللَّهُ' - 'Et vous ne voudrez que si Allah veut' (Al-Insān, 30) se rapporte à :",
    "options": [
      "A) La volonté humaine qui est complètement annulée",
      "B) La suprématie de la volonté divine sur la volonté humaine",
      "C) L'incapacité totale de l'homme à choisir",
      "D) Une métaphore pour la guidance"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce verset montre que la volonté humaine est réelle (car on 'veut' vraiment), mais qu'elle est subordonnée à la volonté divine suprême. C'est un équilibre subtil entre le Qadar (décret) et la responsabilité humaine."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'أَوَّلُ مَا خَلَقَ اللَّهُ الْقَلَمَ' - 'La première chose qu'Allah a créée est le Calame' - est souvent cité concernant :",
    "options": [
      "A) La priorité de l'écriture sur la parole",
      "B) Le début de la création et l'écriture du destin",
      "C) La supériorité de la connaissance",
      "D) L'importance de l'éducation"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce ḥadīth (authentique selon Muslim) montre que le Calame (Al-Qalam) fut créé en premier, et qu'Allah lui ordonna d'écrire tout ce qui arrivera jusqu'au Jour Dernier. C'est lié à la croyance au destin (Al-Qadar)."
  },
  {
    "question": "Parmi les attributs d'Allah, 'Al-Ḥakam' (Le Juge) et 'Al-ʿAdl' (Le Juste) apparaissent dans le Coran. Quelle est la nuance entre ces deux noms selon Ibn Al-Qayyim ?",
    "options": [
      "A) Al-Ḥakam : Celui qui légifère ; Al-ʿAdl : Celui qui rend justice",
      "B) Al-Ḥakam : Celui qui juge entre les gens ; Al-ʿAdl : Celui qui équilibre toute chose",
      "C) Al-Ḥakam : Juge suprême ; Al-ʿAdl : Équitable dans Ses décrets",
      "D) Les trois nuances sont correctes"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ibn Al-Qayyim explique qu'Al-Ḥakam est le Législateur et le Juge suprême, tandis qu'Al-ʿAdl manifeste l'équité parfaite dans Sa création, Ses commandements et Son jugement. Les trois nuances se complètent."
  },
  {
    "question": "Le verset 'لَيْسَ عَلَى الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ جُنَاحٌ فِيمَا طَعِمُوا' - 'Il n'est pas de péché pour ceux qui ont cru et ont fait de bonnes œuvres en ce qu'ils ont consommé' (Al-Māʾidah, 93) aborde :",
    "options": [
      "A) L'abrogation des interdits alimentaires antérieurs",
      "B) Le pardon des péchés involontaires",
      "C) La responsabilité conditionnée par la connaissance",
      "D) La grâce divine après le repentir"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Ce verset fut révélé lorsque le vin fut interdit progressivement. Il rassure ceux qui en avaient consommé avant l'interdiction définitive : pas de péché rétroactif. Il illustre la sagesse de la révélation graduelle."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'يُصْبِحُ عَلَى كُلِّ سُلاَمَى مِنَ النَّاسِ صَدَقَةٌ' - 'Chaque articulation du corps humain doit une aumône chaque matin' - et mentionne que dire 'سُبْحَانَ اللَّهِ' est une aumèse, montre que :",
    "options": [
      "A) Les actes d'adoration remplacent la zakāt",
      "B) Les dhikr sont des aumônes spirituelles",
      "C) La foi se manifeste par les actes des membres",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth illustre plusieurs principes : 1) La foi implique des actes quotidiens, 2) Les évocations (dhikr) sont des œuvres valorisées, 3) Chaque partie du corps peut 'faire l'aumône' par une bonne action, 4) L'adoration englobe tout le quotidien."
  },
  {
    "question": "Concernant la foi aux Messagers, quel verset affirme : 'وَمَا أَرْسَلْنَا مِن قَبْلِكَ مِن رَّسُولٍ إِلَّا نُوحِي إِلَيْهِ أَنَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدُونِ' - 'Nous n'avons envoyé avant toi aucun Messager sans lui révéler : Il n'y a pas de divinité en dehors de Moi, adorez-Moi donc' ?",
    "options": [
      "A) Al-Anbiyāʾ, verset 25",
      "B) An-Naḥl, verset 36",
      "C) Al-Muʾminūn, verset 32",
      "D) Al-Furqān, verset 1"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Ce verset (Al-Anbiyāʾ, 25) établit l'unité du message prophétique : tous les prophètes ont prêché le Tawḥīd (l'unicité d'Allah) et l'adoration exclusive. C'est un pilier de la foi aux Messagers."
  },
  {
    "question": "L'attribut divin 'Al-Qahhār' (Le Tout-Contraignant) est souvent associé dans le Coran à :",
    "options": [
      "A) Al-Ghafūr (Le Pardonneur)",
      "B) Al-Wadūd (Le Bien-Aimant)",
      "C) Ar-Raḥīm (Le Miséricordieux)",
      "D) Al-ʿAzīz (Le Puissant)"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Qahhār apparaît souvent avec Al-ʿAzīz, comme dans 'Il est le Puissant, le Tout-Contraignant' (Al-Zumar, 4). Cette association montre que Sa contrainte s'exerce avec puissance et majesté, non avec tyrannie."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'إِنَّ أَوَّلَ مَا يُحَاسَبُ بِهِ الْعَبْدُ يَوْمَ الْقِيَامَةِ الصَّلَاةُ' - 'La première chose dont le serviteur sera jugé le Jour de la Résurrection est la prière' - souligne :",
    "options": [
      "A) La prière est le pilier le plus important après la shahāda",
      "B) L'importance des actes dans la foi",
      "C) La prière comme distinction entre foi et hypocrisie",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth authentique montre que : 1) La prière est l'acte capital évalué en premier, 2) Elle reflète l'état de la foi, 3) Son acceptation conditionne celle des autres œuvres, 4) Elle distingue le croyant de l'hypocrite."
  },
  {
    "question": "Le verset 'وَمَا خَلَقْنَا السَّمَاءَ وَالْأَرْضَ وَمَا بَيْنَهُمَا بَاطِلًا' - 'Nous n'avons pas créé le ciel et la terre et ce qui est entre eux en vain' (Ṣād, 27) répond à quelle question existentielle ?",
    "options": [
      "A) L'origine de l'univers",
      "B) Le but de la création",
      "C) La fin du monde",
      "D) La nature de l'âme"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce verset affirme que la création a un sens et un but : l'adoration d'Allah et l'épreuve des êtres raisonnables. Il répond directement aux doutes sur 'pourquoi existons-nous ?'"
  },
  {
    "question": "Parmi les anges, 'Jibrīl' est appelé dans le Coran 'Ar-Rūḥ al-Amīn' (l'Esprit fidèle). Dans quelle sourate cette appellation apparaît-elle ?",
    "options": [
      "A) Ash-Shuʿarāʾ, verset 193",
      "B) At-Takwīr, verset 19-21",
      "C) Al-Mudathir, verset 1-5",
      "D) Al-Baqara, verset 97"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : 'L'Esprit fidèle est descendu avec cela [le Coran] sur ton cœur' (Ash-Shuʿarāʾ, 193-194). Cette désignation souligne la fiabilité de Jibrīl comme transmetteur de la révélation."
  },
  {
    "question": "Le concept de 'Al-Ḥikma' (la sagesse) dans la révélation est défini par Al-Jurjānī comme :",
    "options": [
      "A) La connaissance des réalités ultimes et la mise en œuvre conforme à la vérité",
      "B) L'ensemble des lois pratiques",
      "C) Les paraboles coraniques",
      "D) La science des objectifs de la Loi"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Al-Jurjānī définit Al-Ḥikma comme : 'La connaissance des réalités des choses et l'agissement en conformité avec le meilleur'. C'est un attribut d'Allah (Al-Ḥakīm) et une qualité des prophètes."
  },
  {
    "question": "Le verset 'إِنَّ الَّذِينَ آمَنُوا وَالَّذِينَ هَادُوا وَالنَّصَارَىٰ وَالصَّابِئِينَ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ وَعَمِلَ صَالِحًا فَلَهُمْ أَجْرُهُمْ عِندَ رَبِّهِمْ' (Al-Baqara, 62) est souvent mal interprété. Quelle est l'interprétation correcte des savants sunnites ?",
    "options": [
      "A) Toutes les religions mènent au salut",
      "B) Seuls ceux qui ont suivi Muhammad ﷺ après sa venue seront sauvés",
      "C) Ce verset concernait ceux qui étaient sur la vérité avant l'avènement de l'Islam",
      "D) B et C sont correctes"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Les exégètes expliquent que ce verset concernait ceux qui étaient sur la vraie religion (le monothéisme pur) avant la mission de Muhammad ﷺ. Après sa venue, le salut n'est possible que par la foi en lui et l'Islam. Āl ʿImrān, 85 le confirme."
  },
  {
    "question": "Le ḥadīth rapporté par At-Tirmidhī où le Prophète ﷺ dit : 'الدِّينُ النَّصِيحَةُ' - 'La religion, c'est la sincérité' - mentionne plusieurs destinataires de cette sincérité. Lequel n'en fait PAS partie ?",
    "options": [
      "A) Pour Allah",
      "B) Pour Son Livre",
      "C) Pour les dirigeants musulmans",
      "D) Pour les non-musulmans"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Le ḥadīth énumère : 'Pour Allah, pour Son Livre, pour Son Messager, pour les dirigeants des musulmans et pour la communauté musulmane.' La sincérité envers les non-musulmans est une vertu générale, mais n'est pas incluse dans cette énumération spécifique."
  },
  {
    "question": "L'attribut divin 'Al-Bāṭin' (Le Caché) est mentionné avec 'Aẓ-Ẓāhir' (l'Apparent) dans le Coran. Selon Ibn ʿAbbās, que signifient-ils ?",
    "options": [
      "A) Ẓāhir : par Ses preuves ; Bāṭin : par Sa science",
      "B) Ẓāhir : au-dessus du Trône ; Bāṭin : dans les cœurs",
      "C) Ẓāhir : connu par la raison ; Bāṭin : connu par la révélation",
      "D) Ẓāhir : par Sa création ; Bāṭin : par Son essence inconnaissable"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Ibn ʿAbbās explique : 'Il est Apparent par Ses preuves et signes dans la création, et Caché par Son essence inconnaissable.' C'est-à-dire qu'Allah est connu par Ses effets, mais Son essence reste voilée."
  },
  {
    "question": "Le verset 'وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ بَعْضَهُم بِبَعْضٍ لَّهُدِّمَتْ صَوَامِعُ وَبِيَعٌ وَصَلَوَاتٌ وَمَسَاجِدُ يُذْكَرُ فِيهَا اسْمُ اللَّهِ كَثِيرًا' (Al-Ḥajj, 40) montre :",
    "options": [
      "A) La permission de défendre les lieux de culte",
      "B) La sagesse derrière les conflits humains",
      "C) La préservation de la diversité religieuse",
      "D) La supériorité des mosquées sur les églises"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce verset explique une sagesse divine dans l'existence des conflits : s'Il ne repoussait pas certains gens par d'autres, les lieux où Allah est invoqué (y compris les monastères et églises) seraient détruits. C'est une loi sociale divine."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ' - 'Les actions ne valent que par les intentions' - est considéré comme :",
    "options": [
      "A) Un quart de la science islamique",
      "B) Le pivot de la religion",
      "C) Un principe fondamental du fiqh et de la spiritualité",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : L'imam Ash-Shāfiʿī a dit que ce ḥadīth représente le tiers de la science. D'autres savants l'ont appelé 'le pivot de l'Islam'. Il établit que la valeur des actes dépend de l'intention sincère pour Allah."
  },
  {
    "question": "Concernant la foi au Jour Dernier, quel verset décrit : 'يَوْمَ تَبْيَضُّ وُجُوهٌ وَتَسْوَدُّ وُجُوهٌ' - 'Le jour où certains visages s'éclaireront et d'autres s'assombriront' ?",
    "options": [
      "A) Āl ʿImrān, verset 106",
      "B) Al-Qiyāma, verset 22-23",
      "C) Abasa, verset 38-40",
      "D) Az-Zumar, verset 60"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Ce verset (Āl ʿImrān, 106) décrit l'état des gens au Jour du Jugement : les visages lumineux des croyants, et les visages noircis des mécréants. C'est une image forte de la rétribution."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Muhyī' (Celui qui fait vivre) et 'Al-Mumīt' (Celui qui fait mourir) sont :",
    "options": [
      "A) Des attributs opposés mais complémentaires",
      "B) La preuve de la résurrection",
      "C) Des manifestations de la souveraineté divine",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ces deux noms montrent qu'Allah contrôle la vie et la mort. Ils sont complémentaires (comme la nuit et le jour), prouvent qu'Il peut ressusciter les morts, et manifestent Sa souveraineté absolue sur les êtres vivants."
  },
  {
    "question": "Le verset 'إِنَّا عَرَضْنَا الْأَمَانَةَ عَلَى السَّمَاوَاتِ وَالْأَرْضِ وَالْجِبَالِ فَأَبَيْنَ أَن يَحْمِلْنَهَا' - 'Nous avions proposé le dépôt (al-amāna) aux cieux, à la terre et aux montagnes...' (Al-Aḥzāb, 72) parle de :",
    "options": [
      "A) La révélation",
      "B) La responsabilité morale et religieuse",
      "C) Le pacte primordial (Al-Mīthāq)",
      "D) La guidance divine"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : 'Al-amāna' (le dépôt) désigne ici la responsabilité d'obéir à Allah, d'accepter la foi et les commandements. Seul l'homme l'a acceptée, d'où sa dignité mais aussi sa lourde responsabilité."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'لَنْ يُؤْمِنَ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ' - 'Aucun de vous ne sera croyant jusqu'à ce que je sois plus aimé que...' - établit :",
    "options": [
      "A) La supériorité de l'amour prophétique",
      "B) Un degré de perfection de la foi",
      "C) Que l'amour pour le Prophète ﷺ fait partie de la foi",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth authentique montre que l'amour pour le Prophète ﷺ est une condition de la foi parfaite (al-īmān al-kāmil). C'est une branche de la foi, et cet amour doit surpasser tout amour humain."
  },
  {
    "question": "L'attribut divin 'Al-Wadūd' (Le Bien-Aimant) est compris par les exégètes comme :",
    "options": [
      "A) Celui qui aime Ses serviteurs croyants",
      "B) Celui qui est aimé par Ses serviteurs",
      "C) Les deux significations à la fois",
      "D) Celui qui accorde Ses faveurs"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Al-Wadūd combine : 1) Celui qui aime (comme dans 'Il est Pardonneur et Bien-Aimant' - Al-Burūj, 14), 2) Celui qui est digne d'amour. C'est un amour divin qui se manifeste par les bienfaits et la guidance."
  },
  {
    "question": "Le verset 'وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا' - 'On ne vous a donné que peu de science' (Al-Isrāʾ, 85) se rapporte à :",
    "options": [
      "A) La science profane",
      "B) La science de l'âme (ar-rūḥ)",
      "C) La science divine dans son ensemble",
      "D) La science des choses invisibles"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce verset fut révélé en réponse à une question sur l'âme (ar-rūḥ). Il signifie que la connaissance complète de l'âme échappe aux humains, car c'est un domaine du mystère divin (min amri rabbī)."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'مَنْ صَلَّى صَلَاتَنَا وَاسْتَقْبَلَ قِبْلَتَنَا وَأَكَلَ ذَبِيحَتَنَا فَذَلِكَ الْمُسْلِمُ' - 'Celui qui prie comme nous, se tourne vers notre qibla et mange notre bétail égorgé, c'est le musulman' - définit :",
    "options": [
      "A) Les conditions minimales de l'appartenance à l'Islam",
      "B) La différence entre musulman et croyant",
      "C) Les actes manifestes de l'Islam",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth décrit les actes extérieurs qui font reconnaître quelqu'un comme musulman (prière, direction, nourriture halal). C'est le niveau de l'Islam (soumission), distinct mais lié à l'Īmān (foi intérieure)."
  },
  {
    "question": "Parmi les anges, ceux qui sont appelés 'Al-Muʿaqqibāt' (les anges qui se succèdent) sont mentionnés dans le Coran avec quelle fonction ?",
    "options": [
      "A) Noter les actions",
      "B) Protéger l'homme par ordre d'Allah",
      "C) Apporter la révélation",
      "D) Interroger dans la tombe"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : 'Il a des anges qui se relaient devant vous et derrière vous, qui veillent sur vous par ordre d'Allah' (Ar-Raʿd, 11). Ce sont des anges gardiens qui protègent et enregistrent aussi selon certains exégètes."
  },
  {
    "question": "Le verset 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ' - 'Et lorsque Mes serviteurs t'interrogent sur Moi, Je suis proche' (Al-Baqara, 186) est lié à :",
    "options": [
      "A) L'exaucement des invocations",
      "B) La prière nocturne de Ramaḍān",
      "C) La proximité divine par la science",
      "D) La présence divine dans les cœurs"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Ce verset fut révélé concernant l'invocation (duʿāʾ). Il assure qu'Allah est proche pour exaucer, et encourage à L'invoquer avec confiance. 'Je réponds à l'appel de celui qui M'invoque quand il M'invoque.'"
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'تُنْكَحُ الْمَرْأَةُ لِأَرْبَعٍ' - 'La femme est épousée pour quatre raisons' - et cite la religion comme critère préférentiel, montre :",
    "options": [
      "A) La supériorité de la piété sur la beauté",
      "B) Que la foi influence les choix quotidiens",
      "C) L'importance des critères religieux en Islam",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth authentique établit que la religion (dīn) doit être le critère principal dans le choix d'un époux/épouse. Il illustre comment la foi pénètre tous les aspects de la vie, y compris les relations familiales."
  },
  {
    "question": "L'attribut divin 'Al-Mujīb' (Celui qui exauce) est souvent invoqué dans :",
    "options": [
      "A) Les situations de détresse",
      "B) Toutes les invocations",
      "C) Les demandes de guidance",
      "D) La recherche du pardon"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Al-Mujīb est Celui qui répond à toutes les invocations, selon Sa sagesse : parfois Il exauce immédiatement, parfois diffère, parfois substitue quelque chose de mieux. Tout duʿāʾ est entendu et recevra une réponse."
  },
  {
    "question": "Le verset 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ' - 'Dis : Ô Mes serviteurs qui avez commis des excès à votre propre détriment, ne désespérez pas de la miséricorde d'Allah' (Az-Zumar, 53) souligne :",
    "options": [
      "A) L'immensité du pardon divin",
      "B) La condition du repentir sincère",
      "C) Que le polythéisme seul est exclu de ce pardon",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset magnifique offre l'espoir à tout pécheur, quel que soit son péché (sauf le shirk non repenti). Il encourage au repentir (tawba) et montre que la miséricorde divine dépasse toute faute."
  },
  {
    "question": "Le ḥadīth rapporté par Abū Dāwūd où le Prophète ﷺ dit : 'إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا' - 'Allah est Pur et n'accepte que ce qui est pur' - concerne :",
    "options": [
      "A) La purification rituelle",
      "B) La licéité des gains et nourritures",
      "C) La sincérité des actions",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth a plusieurs applications : 1) Les gains doivent être licites pour que les actes soient acceptés, 2) Le corps doit être purifié pour la prière, 3) L'intention doit être pure. C'est un principe général de purification spirituelle et matérielle."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Ghaffār' (Le Tout-Pardonnant) et 'Al-Ghafūr' (Le Pardonneur) dérivent de la même racine (Gh-F-R). Quelle est la différence selon Ar-Rāghib Al-Aṣfahānī ?",
    "options": [
      "A) Al-Ghaffār : pardonne les grands péchés ; Al-Ghafūr : les petits",
      "B) Al-Ghaffār : pardonne fréquemment ; Al-Ghafūr : pardonne abondamment",
      "C) Al-Ghaffār : couvre les péchés ; Al-Ghafūr : les efface",
      "D) Ils sont synonymes"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Les linguistes expliquent qu'Al-Ghaffār insiste sur la fréquence et la répétition du pardon (celui qui pardonne sans cesse), tandis qu'Al-Ghafūr souligne l'abondance et l'immensité du pardon (celui qui pardonne même les grands péchés)."
  },
  {
    "question": "Le verset 'وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ' - 'Ne suis pas ce dont tu n'as aucune connaissance' (Al-Isrāʾ, 36) met en garde contre :",
    "options": [
      "A) Les suppositions et les rumeurs",
      "B) L'imitation aveugle en matière de religion",
      "C) Les jugements hâtifs",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset commande de fonder ses croyances, paroles et actes sur la connaissance certaine (ʿilm), pas sur la conjecture (ẓann). Il condamne la crédulité, la médisance, et l'imitation irréfléchie (taqlīd) en matière de foi."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ' - 'Allah ne regarde pas vos apparences ni vos biens, mais Il regarde vos cœurs et vos actions' - est souvent cité avec quel autre ḥadīth similaire ?",
    "options": [
      "A) 'Les actions ne valent que par les intentions'",
      "B) 'La foi est soixante-dix branches'",
      "C) 'La pudeur fait partie de la foi'",
      "D) 'Cherchez la science même en Chine'"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Ces deux ḥadīths (celui-ci et 'Les actions ne valent que par les intentions') sont complémentaires : l'un souligne l'importance de l'intention (cœur), l'autre l'importance de l'action conforme. Ensemble, ils définissent l'acte accepté : sincère et correct."
  },
  {
    "question": "Le verset 'إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ' - 'Les croyants ne sont que des frères' (Al-Ḥujurāt, 10) établit :",
    "options": [
      "A) L'égalité raciale en Islam",
      "B) Le lien spirituel supérieur aux liens du sang",
      "C) L'obligation de la réconciliation entre musulmans",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset fondamental établit : 1) La fraternité universelle des croyants, 2) L'obligation de réconcilier les frères en conflit, 3) La supériorité du lien de foi sur tout autre lien, 4) L'égalité devant Allah quelle que soit l'origine."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Malik' (Le Souverain) apparaît dans plusieurs formes. Quelle est la nuance entre 'Al-Malik', 'Al-Mālik' et 'Al-Mallāk' selon les savants de la langue ?",
    "options": [
      "A) Al-Malik : Roi par essence ; Al-Mālik : Possesseur ; Al-Mallāk : Très possessif",
      "B) Al-Malik : Souverain des cieux et terre ; Al-Mālik : Possesseur du Jour du Jugement ; Al-Mallāk : Non utilisé pour Allah",
      "C) Ce sont des variantes sans différence",
      "D) Al-Malik et Al-Mālik sont synonymes, Al-Mallāk est un intensif"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Malik et Al-Mālik sont essentiellement synonymes (Souverain, Roi), mais Al-Mālik souligne la possession absolue. Al-Mallāk est une forme intensive (Très Souverain) mais rarement utilisée comme nom divin. 'Malik' (avec kasra) est différent : gardien de l'Enfer."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ décrit les sept catégories protégées par l'ombre d'Allah au Jour du Jugement inclut :",
    "options": [
      "A) Un jeune qui a grandi dans l'adoration d'Allah",
      "B) Deux hommes qui s'aiment en Allah",
      "C) Un homme invité par une femme de rang et qui dit 'Je crains Allah'",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ces trois catégories font partie des sept mentionnées dans le ḥadīth authentique. Les autres incluent : un chef juste, un homme dont le cœur est attaché aux mosquées, un donneur d'aumône cachée, un qui invoque Allah en pleurant."
  },
  {
    "question": "Le verset 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا' - 'Et parmi Ses signes : Il a créé pour vous, de vous-mêmes, des épouses afin que vous trouviez le calme auprès d'elles' (Ar-Rūm, 21) montre :",
    "options": [
      "A) La complémentarité homme-femme comme signe divin",
      "B) Que le mariage fait partie de la fitra",
      "C) La sagesse derrière la création des genres",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset présente le mariage et l'amour conjugal comme un 'signe' (āya) d'Allah, une preuve de Sa sagesse et miséricorde. Il fait partie de la fitra humaine et montre l'harmonie voulue par le Créateur."
  },
  {
    "question": "L'attribut divin 'Al-Qādir' (Le Puissant) et 'Al-Muqtadir' (Celui qui a pouvoir sur tout) ont une nuance importante. Laquelle ?",
    "options": [
      "A) Al-Qādir : capable ; Al-Muqtadir : tout-puissant",
      "B) Al-Qādir : puissant par essence ; Al-Muqtadir : qui exerce Sa puissance",
      "C) Al-Muqtadir est une forme plus intensive",
      "D) Toutes ces nuances sont correctes"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Les exégètes expliquent qu'Al-Qādir signifie Celui qui a la capacité absolue, Al-Muqtadir Celui dont la puissance s'exerce parfaitement sur toute chose. Al-Muqtadir est plus intense, incluant la maîtrise totale et la réalisation."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ' - 'Que celui qui croit en Allah et au Jour Dernier dise du bien ou se taise' - concerne :",
    "options": [
      "A) L'éthique de la parole",
      "B) La préservation de la foi",
      "C) La responsabilité des croyants",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth relie directement la foi (croyance en Allah et au Jour Dernier) au comportement verbal. Il montre que la foi implique le contrôle de la langue, la responsabilité des paroles, et que le silence est souvent préférable."
  },
  {
    "question": "Le verset 'وَلَا تُفْسِدُوا فِي الْأَرْضِ بَعْدَ إِصْلَاحِهَا' - 'Ne semez pas la corruption sur la terre après qu'elle ait été réformée' (Al-Aʿrāf, 56) vise particulièrement :",
    "options": [
      "A) La corruption écologique",
      "B) La désobéissance aux prophètes après leur venue",
      "C) Le polythéisme et l'immoralité",
      "D) La perturbation de l'ordre social"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le contexte de ce verset montre qu'il vise ceux qui rejettent les prophètes et corrompent la terre (spirituellement et moralement) après qu'Allah y ait envoyé des réformateurs. C'est un avertissement contre l'ingratitude après la guidance."
  },
  {
    "question": "Parmi les anges, ceux qui sont 'ḥamala al-ʿarsh' (porteurs du Trône) sont au nombre de huit selon le Coran. Dans quel verset cela est-il mentionné ?",
    "options": [
      "A) Al-Ḥāqqa, verset 17",
      "B) Ghāfir, verset 7",
      "C) Az-Zumar, verset 75",
      "D) Al-Muʾminūn, verset 86"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : 'Et pendant que les anges se tiendront sur les bords du ciel, huit d'entre eux porteront sur leurs épaules le Trône de ton Seigneur' (Al-Ḥāqqa, 17). C'est une description du Jour Dernier."
  },
  {
    "question": "Le ḥadīth rapporté par At-Tirmidhī où le Prophète ﷺ dit : 'الْكَيِّسُ مَنْ دَانَ نَفْسَهُ وَعَمِلَ لِمَا بَعْدَ الْمَوْتِ' - 'L'homme intelligent est celui qui se juge lui-même et œuvre pour ce qui vient après la mort' - définit l'intelligence comme :",
    "options": [
      "A) La préparation à l'au-delà",
      "B) L'autocritique et la responsabilité",
      "C) La priorité donnée à la vie éternelle",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth donne une définition spirituelle de l'intelligence (al-kayyis) : 1) Se juger soi-même (comptabiliser ses actes), 2) Œuvrer pour l'au-delà, 3) Donner la priorité à la vie éternelle sur la vie éphémère."
  },
  {
    "question": "L'attribut divin 'Al-Ḥafīẓ' (Le Préservateur) est compris comme :",
    "options": [
      "A) Celui qui préserve les cieux et la terre de la destruction",
      "B) Celui qui préserve les actions des serviteurs pour le Jugement",
      "C) Celui qui préserve les croyants du mal et de l'égarement",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Ḥafīẓ a plusieurs dimensions : 1) Préservation de la création, 2) Enregistrement des actes (comme dans 'des gardiens, des nobles scribes'), 3) Protection des croyants, 4) Préservation du Coran. C'est un nom aux multiples facettes."
  },
  {
    "question": "Le verset 'وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ' - 'Nous avons honoré les fils d'Adam' (Al-Isrāʾ, 70) mentionne plusieurs formes d'honneur. Laquelle n'en fait PAS partie ?",
    "options": [
      "A) La guidance par la révélation",
      "B) La domination sur les autres créatures",
      "C) La raison et le libre arbitre",
      "D) La richesse matérielle"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Le verset mentionne : 'Nous les avons transportés sur terre et mer, Nous les avons nourris de bonnes choses, Nous les avons favorisés grandement par-dessus la plupart de Nos créations.' La richesse n'est pas explicitement mentionnée, mais fait partie des faveurs générales."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'لاَ يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ' - 'N'entrera pas au Paradis celui qui a dans le cœur un atome d'orgueil' - définit l'orgueil comme :",
    "options": [
      "A) Le rejet de la vérité",
      "B) Le mépris des gens",
      "C) Les deux à la fois",
      "D) La satisfaction de soi"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Dans la suite du ḥadīth, le Prophète ﷺ définit l'orgueil (kibr) comme : 'le rejet de la vérité (baṭru l-ḥaqq) et le mépris des gens (ghamṭu n-nās)'. C'est un péché du cœur qui corrompt la foi."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Wakīl' (Le Gérant, l'Intendant) est souvent invoqué dans les situations de :",
    "options": [
      "A) Détresse et impuissance",
      "B) Confiance et délégation des affaires à Allah",
      "C) Recherche de subsistance",
      "D) Protection contre les ennemis"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Al-Wakīl est Celui à qui on confie ses affaires (tawakkul). C'est le nom de la confiance absolue : quand le croyant fait son effort puis s'en remet à Allah, sachant qu'Il est le meilleur Garant."
  },
  {
    "question": "Le verset 'إِنَّ هَٰذِهِ أُمَّتُكُمْ أُمَّةً وَاحِدَةً وَأَنَا رَبُّكُمْ فَاعْبُدُونِ' - 'Voici votre communauté, une communauté unique, et Je suis votre Seigneur, adorez-Moi donc' (Al-Anbiyāʾ, 92) s'adresse à :",
    "options": [
      "A) La nation de Muhammad ﷺ uniquement",
      "B) Tous les prophètes et leurs communautés",
      "C) Les gens du Livre",
      "D) L'humanité entière"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce verset rappelle que tous les prophètes et leurs vrais suivants forment une seule communauté (umma wāḥida) dans la foi au Tawḥīd. C'est un appel à l'unité du message monothéiste à travers l'histoire."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'إِنَّ الْعَبْدَ لَيَتَكَلَّمُ بِالْكَلِمَةِ مِنْ رِضْوَانِ اللَّهِ لَا يُلْقِي لَهَا بَالًا يَرْفَعُهُ اللَّهُ بِهَا دَرَجَاتٍ' - 'Le serviteur prononce une parole agréée d'Allah sans y prêter attention, et Allah l'élève par elle de plusieurs degrés' - encourage :",
    "options": [
      "A) La parole juste et utile",
      "B) La sincérité dans les paroles",
      "C) L'invocation discrète",
      "D) L'enseignement de la religion"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Ce ḥadīth montre la valeur immense d'une parole de bien, même dite sans prétention. Il encourage à dire constamment du bien, car on ne sait pas quelle parole peut nous élever auprès d'Allah."
  },
  {
    "question": "L'attribut divin 'Al-Fattāḥ' (Celui qui ouvre) signifie :",
    "options": [
      "A) Celui qui ouvre les portes de la subsistance",
      "B) Celui qui ouvre les cœurs à la foi",
      "C) Celui qui tranche entre les gens par Sa justice",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Fattāḥ a plusieurs sens : 1) Celui qui ouvre les portes des bienfaits, 2) Celui qui ouvre les cœurs à l'Islam, 3) Celui qui juge (comme dans 'Notre Seigneur, tranche entre nous et notre peuple avec la vérité, car Toi Tu es le Meilleur des juges')."
  },
  {
    "question": "Le verset 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا' - 'Allah n'impose à aucune âme une charge supérieure à sa capacité' (Al-Baqara, 286) est un principe fondamental concernant :",
    "options": [
      "A) La responsabilité légale (taklīf)",
      "B) La justice divine",
      "C) L'adaptation de la religion aux réalités humaines",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset établit que : 1) Les obligations religieuses sont à la mesure des capacités humaines, 2) Allah est Juste et ne demande pas l'impossible, 3) Les difficultés entraînent des allègements (rukhaṣ), 4) C'est une miséricorde divine."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'إِنَّ اللَّهَ تَعَالَى يُحِبُّ أَنْ تُؤْتَى رُخَصُهُ كَمَا يَكْرَهُ أَنْ تُؤْتَى مَعْصِيَتُهُ' - 'Allah aime qu'on use de Ses permissions, comme Il déteste qu'on Lui désobéisse' - concerne :",
    "options": [
      "A) Les facilités légales (rukhaṣ)",
      "B) L'équilibre dans la religion",
      "C) Le refus de l'excès (ghuluww)",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth enseigne que les facilités accordées par Allah (comme rompre le jeûne en voyage) font partie de Sa miséricorde et doivent être utilisées, sans tomber dans l'excès rigoriste. C'est l'équilibre (wasatiyya) de l'Islam."
  },
  {
    "question": "Parmi les noms d'Allah, 'As-Sabūr' (Le Patient) apparaît dans les listes des 99 noms mais pas directement dans le Coran. Comment les savants le justifient-ils ?",
    "options": [
      "A) Il est dérivé de l'attribut 'patience' mentionné dans les ḥadīths",
      "B) Il est implicite dans des versets comme 'Allah est avec les patients'",
      "C) Il fait partie des noms établis par la tradition prophétique",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : As-Sabūr n'apparaît pas textuellement dans le Coran, mais : 1) La patience (ṣabr) est attribuée à Allah dans le sens qu'Il retarde le châtiment, 2) Les ḥadīths l'incluent dans les 99 noms, 3) Il est conforme aux attributs divins de perfection."
  },
  {
    "question": "Le verset 'وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِن قَبْلِهِ الرُّسُلُ' - 'Muhammad n'est qu'un messager, des messagers avant lui sont passés' (Āl ʿImrān, 144) fut révélé après quelle bataille pour corriger une rumeur ?",
    "options": [
      "A) Badr",
      "B) Uḥud",
      "C) Khandaq",
      "D) Ḥunayn"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce verset fut révélé lors de la bataille d'Uḥud, quand une rumeur disait que le Prophète ﷺ était mort. Il rappelle qu'il est un messager mortel comme les autres, et que la religion est préservée par Allah, non par un homme."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'إِنَّ أَحَبَّكُمْ إِلَيَّ وَأَقْرَبَكُمْ مِنِّي مَجْلِسًا يَوْمَ الْقِيَامَةِ أَحَاسِنُكُمْ أَخْلَاقًا' - 'Les plus aimés de moi et les plus proches de moi au Jour Dernier sont les meilleurs d'entre vous en moralité' - souligne :",
    "options": [
      "A) Le lien entre l'amour pour le Prophète et la bonne moralité",
      "B) Que la moralité est un critère de proximité spirituelle",
      "C) L'importance des bonnes manières en Islam",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth établit que : 1) La bonne moralité (ḥusn al-khuluq) est une voie pour gagner l'amour du Prophète ﷺ, 2) Elle détermine la proximité avec lui dans l'au-delà, 3) C'est un objectif central de la foi."
  },
  {
    "question": "L'attribut divin 'Al-Jamīl' (Le Beau) n'apparaît pas textuellement dans le Coran comme nom propre, mais est établi par :",
    "options": [
      "A) Le ḥadīth : 'Allah est Beau et aime la beauté' (Muslim)",
      "B) Des versets comme 'À Allah appartiennent les noms les plus beaux'",
      "C) La beauté parfaite de Sa création",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Jamīl est considéré comme un des noms d'Allah car : 1) Le ḥadīth authentique le mentionne, 2) Les 'noms les plus beaux' incluent nécessairement la beauté, 3) La beauté de la création reflète Sa beauté, 4) C'est un attribut de perfection."
  },
  {
    "question": "Le verset 'وَإِن تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا' - 'Si vous comptez les bienfaits d'Allah, vous ne pourrez les dénombrer' (Ibrāhīm, 34) est souvent récité pour :",
    "options": [
      "A) Rappeler l'immensité de la gratitude due",
      "B) Stimuler la reconnaissance (shukr)",
      "C) Montrer l'omniprésence des bienfaits divins",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset est un rappel puissant que : 1) Les bienfaits d'Allah sont innombrables, 2) La gratitude doit être constante, 3) Même les épreuves contiennent des bienfaits cachés, 4) L'homme est toujours dans le besoin de Son Seigneur."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'لاَ تَقُومُ السَّاعَةُ حَتَّى يُقْبَضَ الْعِلْمُ' - 'L'Heure ne se lèvera pas avant que la science ne soit retirée' - se réfère à :",
    "options": [
      "A) La disparition des savants pieux",
      "B) L'ignorance généralisée malgré l'information",
      "C) La mort des porteurs du Coran",
      "D) Toutes ces interprétations"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Les savants expliquent que 'retrait de la science' signifie : 1) La mort des savants authentiques, 2) La montée de l'ignorance religieuse même chez les lettrés, 3) La disparition des gens qui appliquent et enseignent le Coran. C'est un signe majeur de la Fin des Temps."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Muʿṭī' (Le Donateur) et 'Al-Māniʿ' (Celui qui empêche) sont :",
    "options": [
      "A) Deux aspects de Sa providence",
      "B) La sagesse derrière le don et le refus",
      "C) Des preuves de Sa complète maîtrise",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ces deux noms montrent qu'Allah donne ce qu'Il veut à qui Il veut, et empêche ce qu'Il veut. Cela enseigne au croyant : 1) La gratitude pour les dons, 2) La patience face aux privations, 3) La confiance que ce qu'Allah choisit est meilleur."
  },
  {
    "question": "Le verset 'وَلَا تَحْسَبَنَّ اللَّهَ غَافِلًا عَمَّا يَعْمَلُ الظَّالِمُونَ' - 'Ne pense pas qu'Allah soit inattentif à ce que font les injustes' (Ibrāhīm, 42) répond à :",
    "options": [
      "A) L'apparent succès des tyrans",
      "B) Le délai dans le châtiment",
      "C) La patience divine comme épreuve",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset rassure les croyants face à l'injustice triomphante : 1) Allah voit tout, 2) Il retarde le châtiment par sagesse, 3) Ce délai est une épreuve pour les croyants et une occasion de repentir pour les injustes, 4) La rétribution est certaine."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ' - 'Celui qui jeûne Ramaḍān avec foi et en recherchant la récompense, ses péchés antérieurs lui sont pardonnés' - relie :",
    "options": [
      "A) Foi et actes d'adoration",
      "B) Intention et pardon",
      "C) Persévérance et récompense",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth montre que : 1) L'acte (jeûne) doit être accompagné de foi (īmān) et d'intention pure (iḥtisāb), 2) La récompense est le pardon complet, 3) Les actes sincères effacent les péchés, 4) C'est une miséricorde spécifique à Ramaḍān."
  },
  {
    "question": "L'attribut divin 'Al-Muqaddim' (Celui qui met en avant) et 'Al-Mu'akhkhir' (Celui qui met en arrière) se manifestent dans :",
    "options": [
      "A) L'avancement et le recul des peuples",
      "B) L'élévation et l'abaissement des individus",
      "C) L'ordre de la création et du Jugement",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ces deux noms montrent qu'Allah donne la priorité à qui Il veut (en guidance, honneur, subsistance) et retarde qui Il veut. C'est une manifestation de Sa souveraineté absolue sur les destinées."
  },
  {
    "question": "Le verset 'وَلَا تَقْتُلُوا أَوْلَادَكُمْ خَشْيَةَ إِمْلَاقٍ نَّحْنُ نَرْزُقُهُمْ وَإِيَّاكُمْ' - 'Ne tuez pas vos enfants par crainte de pauvreté : c'est Nous qui les pourvoyons de subsistance, tout comme vous' (Al-Isrāʾ, 31) condamnait :",
    "options": [
      "A) L'infanticide des filles en Arabie préislamique",
      "B) L'avortement par crainte économique",
      "C) La négligence des enfants",
      "D) Toutes ces pratiques"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset interdit toute forme de mise en danger de la vie des enfants, en particulier l'infanticide (waʾd) pratiqué avant l'Islam. Il établit le principe que la subsistance vient d'Allah, et qu'Il garantit les besoins de Ses créatures."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ' - 'Le musulman est celui dont les musulmans sont à l'abri de sa langue et de sa main' - définit le musulman par :",
    "options": [
      "A) Sa non-nuisance envers autrui",
      "B) Son comportement social",
      "C) La sécurité qu'il procure aux autres",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Cette définition minimale mais profonde du musulman inclut : 1) Ne pas nuire physiquement (main), 2) Ne pas nuire verbalement (langue), 3) Assurer la sécurité sociale, 4) C'est la base éthique de la coexistence islamique."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Muhsī' (Celui qui garde en compte) est lié à :",
    "options": [
      "A) La science divine qui englobe toute chose",
      "B) L'enregistrement des actions pour le Jugement",
      "C) La préservation des décrets",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Muhsī signifie que rien n'échappe au compte d'Allah : 1) Il connaît le nombre exact de toute chose, 2) Il enregistre chaque acte, parole et intention, 3) Il préserve ces comptes pour le Jour de la Rétribution. C'est un nom qui inspire la vigilance."
  },
  {
    "question": "Le verset 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا * إِنَّ مَعَ الْعُسْرِ يُسْرًا' - 'À côté de la difficulté est une facilité ! À côté de la difficulté est une facilité !' (Ash-Sharḥ, 5-6) répété deux fois, enseigne :",
    "options": [
      "A) Que chaque épreuve a au moins deux issues faciles",
      "B) L'optimisme théologique (rajaʾ)",
      "C) La promesse divine d'allègement après l'effort",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset, répété pour l'insistance, est un réconfort divin : 1) Toute difficulté est suivie de facilité, 2) Cette facilité est double (d'où la répétition), 3) C'est une promesse certaine, 4) Il encourage à persévérer avec espoir."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'إِنَّمَا بُعِثْتُ لِأُتَمِّمَ مَكَارِمَ الْأَخْلَاقِ' - 'Je n'ai été envoyé que pour parfaire les nobles moralités' - montre :",
    "options": [
      "A) L'objectif éthique de la mission prophétique",
      "B) Que la moralité est le cœur de la réforme islamique",
      "C) La continuité avec les vertus universelles",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth capital établit que : 1) La mission de Muhammad ﷺ est l'achèvement (tatmīm) des bonnes moralités, 2) L'Islam confirme et élève les vertus naturelles, 3) La réforme morale est centrale, 4) C'est une religion de perfectionnement spirituel et social."
  },
  {
    "question": "L'attribut divin 'Al-Mubdiʾ' (Celui qui produit sans modèle) et 'Al-Muʿīd' (Celui qui redonne existence) se rapportent à :",
    "options": [
      "A) La création originelle et la résurrection",
      "B) L'innovation dans la création",
      "C) La puissance créatrice absolue",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ces deux noms montrent qu'Allah : 1) Crée ex nihilo sans précédent (Al-Mubdiʾ), 2) Ressuscite les morts avec la même facilité (Al-Muʿīd), 3) Sa puissance créatrice n'a besoin d'aucun modèle, 4) La résurrection est aussi certaine que la création première."
  },
  {
    "question": "Le verset 'وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ' - 'L'homme n'obtient que [le fruit] de ses efforts' (An-Najm, 39) est souvent cité concernant :",
    "options": [
      "A) La responsabilité individuelle",
      "B) L'inutilité de compter sur les autres",
      "C) La récompense proportionnée à l'effort",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset établit le principe de la responsabilité personnelle devant Allah : 1) Chacun récolte ce qu'il sème, 2) On ne peut compter sur les mérites des autres, 3) L'effort sincère est toujours récompensé, 4) C'est une justice parfaite."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ' - 'Celui qui soulage un croyant d'une peine de ce monde, Allah le soulagera d'une peine du Jour de la Résurrection' - illustre :",
    "options": [
      "A) La réciprocité divine",
      "B) La solidarité comme acte de foi",
      "C) Le lien entre actions mondaines et rétribution ultime",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth montre que : 1) Aider autrui est un acte spirituel récompensé dans l'au-delà, 2) Allah traite les serviteurs comme ils traitent leurs frères, 3) La foi se manifeste par la compassion active, 4) C'est une motivation pour le bien social."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Ḥasīb' (Celui qui tient compte de tout) est souvent invoqué pour :",
    "options": [
      "A) Se rappeler qu'Allah suffit comme garant",
      "B) Se protéger de la peur des gens",
      "C) Se remettre à Allah après un effort",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Ḥasīb signifie qu'Allah est le Comptable suprême qui suffit à Ses serviteurs. On l'invoque quand on craint l'injustice des gens : 'Allah me suffit, et quel excellent Garant !' Il encourage à craindre uniquement Allah."
  },
  {
    "question": "Le verset 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَقُولُوا قَوْلًا سَدِيدًا * يُصْلِحْ لَكُمْ أَعْمَالَكُمْ' - 'Ô croyants ! Craignez Allah et parlez avec droiture, Il réformera vos actions' (Al-Aḥzāb, 70-71) lie :",
    "options": [
      "A) Piété et parole juste",
      "B) Rectitude verbale et réforme des actes",
      "C) La crainte d'Allah et la sincérité du discours",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ces versets montrent un enchaînement spirituel : 1) La piété (taqwā) conduit à la parole droite, 2) La parole droite entraîne la réforme divine des actions, 3) C'est un cercle vertueux où la langue est la clé de la rectitude générale."
  },
  {
    "question": "Le ḥadīth rapporté par At-Tirmidhī où le Prophète ﷺ dit : 'إِذَا مَاتَ ابْنُ آدَمَ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثٍ' - 'Quand le fils d'Adam meurt, son œuvre s'arrête sauf trois choses' - mentionne comme œuvre continue :",
    "options": [
      "A) Une science utile qu'il a laissée",
      "B) Une aumône continue (ṣadaqa jāriya)",
      "C) Un enfant pieux qui prie pour lui",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth célèbre énumère les trois actions dont la récompense continue après la mort : 1) Une aumône continue (comme un puits, une mosquée), 2) Une science utile enseignée, 3) Un enfant pieux qui invoque pour lui. C'est une motivation pour l'œuvre durable."
  },
  {
    "question": "Le verset 'وَمَا أَرْسَلْنَا مِن رَّسُولٍ إِلَّا بِلِسَانِ قَوْمِهِ' - 'Nous n'avons envoyé de Messager qu'avec la langue de son peuple' (Ibrāhīm, 4) montre :",
    "options": [
      "A) L'adaptation de la révélation à la compréhension humaine",
      "B) Que chaque prophète fut envoyé à sa propre nation d'abord",
      "C) La clarté et l'accessibilité du message divin",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset illustre la sagesse divine dans la communication : 1) Les prophètes parlent la langue de leur peuple pour être compris, 2) C'est une miséricorde, 3) Cela n'enlève rien à l'universalité du message final (l'Islam en arabe)."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'لَا حَسَدَ إِلَّا فِي اثْنَتَيْنِ' - 'Pas d'envie permise sauf dans deux cas' - mentionne :",
    "options": [
      "A) Un homme à qui Allah a donné la richesse et la dépense dans le bien",
      "B) Un homme à qui Allah a donné la sagesse et qui juge avec elle",
      "C) Un homme à qui Allah a donné le Coran et qui le lit nuit et jour",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ces trois cas (dans différentes versions) sont mentionnés. L'envie permise (ghibṭa) est l'admiration qui pousse à imiter sans souhaiter la perte de l'autre. C'est une motivation positive pour rivaliser dans le bien."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Muqīt' (Le Gardien, le Nourricier) est spécifiquement lié à :",
    "options": [
      "A) La préservation des preuves contre les négateurs",
      "B) La subsistance physique et spirituelle",
      "C) La protection des croyants dans les batailles",
      "D) L'enregistrement des actions"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Al-Muqīt est Celui qui pourvoit à la nourriture (qūt) des corps et des cœurs. Il garantit la subsistance à toute créature et nourrit aussi les âmes par la foi et la sagesse."
  },
  {
    "question": "Le verset 'وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ' - 'La bonne action et la mauvaise ne sont pas égales. Repousse [le mal] par ce qui est meilleur' (Fuṣṣilat, 34) enseigne :",
    "options": [
      "A) La supériorité éthique de répondre au mal par le bien",
      "B) Que la patience active est une victoire spirituelle",
      "C) Comment transformer un ennemi en allié",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset ordonne une éthique élevée : 1) Ne pas s'abaisser au niveau du mal, 2) Répondre par une attitude meilleure, 3) Cela peut amener l'ennemi à changer, 4) C'est une forme de jihad spirituel."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'مَنْ كَانَ فِي حَاجَةِ أَخِيهِ كَانَ اللَّهُ فِي حَاجَتِهِ' - 'Celui qui s'occupe du besoin de son frère, Allah s'occupera de son besoin' - lie :",
    "options": [
      "A) L'aide mutuelle et l'aide divine",
      "B) La solidarité et la récompense spirituelle",
      "C) Le service des créatures et la faveur du Créateur",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth établit une loi spirituelle : aider autrui attire l'aide divine. C'est une forme de 'commerce' avec Allah : on Lui prête service à Ses créatures, et Il nous rend au multiple."
  },
  {
    "question": "L'attribut divin 'Al-Matīn' (Le Très-Ferme) est souvent associé à :",
    "options": [
      "A) La force inébranlable",
      "B) La constance dans l'exécution de Sa volonté",
      "C) La solidité de Sa promesse et Sa menace",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Matīn décrit la fermeté absolue d'Allah : 1) Sa force est inépuisable, 2) Sa volonté ne fléchit jamais, 3) Ses décrets sont immuables, 4) C'est la stabilité parfaite contrastant avec l'instabilité des créatures."
  },
  {
    "question": "Le verset 'وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ' - 'Rappelle, car le rappel profite aux croyants' (Adh-Dhāriyāt, 55) s'adresse au Prophète ﷺ mais s'applique aussi :",
    "options": [
      "A) Aux savants et prédicateurs",
      "B) À tout musulman envers lui-même et sa famille",
      "C) À la nécessité constante du rappel (tadhkīr)",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset établit le principe du rappel (tadhkīr) comme : 1) Une mission prophétique, 2) Une responsabilité des savants, 3) Un devoir de tout musulman envers lui-même et les autres, 4) Une nécessité car la foi a besoin d'être constamment ravivée."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'إِنَّ اللَّهَ تَعَالَى حَيِيٌّ سِتِّيرٌ' - 'Allah est Pudique, Il aime cacher [les défauts]' - encourage :",
    "options": [
      "A) À cacher ses propres péchés et ceux des autres",
      "B) À ne pas exposer les nudités",
      "C) À être discret dans ses actes d'adoration",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth enseigne que : 1) Allah voile les défauts de Ses serviteurs, 2) Nous devons imiter cet attribut en cachant nos propres fautes et celles des autres, 3) La pudeur (ḥayāʾ) est une qualité divine et humaine, 4) Il aime la discrétion."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Wāsiʿ' (L'Ample, le Vaste) se rapporte à :",
    "options": [
      "A) L'immensité de Sa miséricorde",
      "B) L'étendue de Sa science et de Sa puissance",
      "C) La suffisance de Ses ressources pour toute création",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Wāsiʿ signifie que rien n'échappe à Son emprise : 1) Sa miséricorde embrasse toute chose, 2) Sa science et Sa puissance sont sans limites, 3) Ses trésors sont inépuisables, 4) Il suffit à toute demande."
  },
  {
    "question": "Le verset 'قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ' - 'Dis : Ma prière, mon adoration, ma vie et ma mort sont pour Allah, Seigneur de l'univers' (Al-Anʿām, 162) exprime :",
    "options": [
      "A) La consécration totale à Allah",
      "B) Le rejet de tout polythéisme",
      "C) L'intégralité de la vie comme acte d'adoration",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset est la définition même du monothéisme pratique : tout est voué à Allah. C'est la réponse du musulman à la question 'pourquoi vis-tu ?' : pour adorer Allah dans tous les aspects de l'existence."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'الْإِسْلَامُ عَلَى خَمْسٍ' - 'L'Islam est bâti sur cinq [piliers]' - énumère les piliers. Lequel de ces actes n'en fait PAS partie ?",
    "options": [
      "A) Le témoignage de foi (shahāda)",
      "B) La prière (ṣalāt)",
      "C) Le pèlerinage (ḥajj)",
      "D) Le bon comportement (ḥusn al-khuluq)"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Les cinq piliers sont : 1) Shahāda, 2) Ṣalāt, 3) Zakāt, 4) Ṣawm, 5) Ḥajj. Le bon comportement est une branche de la foi (furūʿ al-īmān) mais n'est pas compté parmi les piliers structurants de l'Islam."
  },
  {
    "question": "L'attribut divin 'Al-Mujīb' (Celui qui exauce) est mentionné dans le contexte du verset : 'إِذْ تَسْتَغِيثُونَ رَبَّكُمْ فَاسْتَجَابَ لَكُمْ' - 'Lorsque vous imploriez le secours de votre Seigneur et qu'Il vous exauça' (Al-Anfāl, 9). Cela se rapporte à :",
    "options": [
      "A) La bataille de Badr",
      "B) La bataille d'Uḥud",
      "C) Le pacte d'Al-Ḥudaybiyya",
      "D) La conquête de La Mecque"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Ce verset décrit l'exaucement d'Allah lors de Badr, quand les musulmans supplièrent Son aide face à une armée supérieure. Allah envoya des anges en renfort. C'est une manifestation d'Al-Mujīb dans l'histoire."
  },
  {
    "question": "Le verset 'وَاللَّهُ يُرِيدُ أَن يَتُوبَ عَلَيْكُمْ' - 'Allah veut accepter votre repentir' (An-Nisāʾ, 27) montre :",
    "options": [
      "A) La volonté divine de pardonner",
      "B) L'encouragement au repentir (tawba)",
      "C) Que le repentir est toujours possible avant la mort",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset est une bonne nouvelle pour les pécheurs : 1) Allah Lui-même veut leur pardon, 2) Il les invite à revenir à Lui, 3) La porte du repentir est ouverte tant que la mort n'est pas venue, 4) C'est une preuve de Sa miséricorde prioritaire."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'طُوبَى لِمَنْ وَجَدَ فِي صَحِيفَتِهِ اسْتِغْفَارًا كَثِيرًا' - 'Heureux celui qui trouve dans son registre beaucoup de demandes de pardon' - souligne l'importance :",
    "options": [
      "A) De l'istighfār (demande de pardon) constant",
      "B) De la conscience de ses imperfections",
      "C) De la préparation au Jour du Jugement",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth montre que : 1) L'istighfār fréquent est une preuve d'humilité et de conscience de soi, 2) C'est une œuvre aimée d'Allah, 3) Cela sera un trésor au Jour Dernier, 4) C'est la marque du croyant qui ne se sent jamais parfait."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Muʿizz' (Celui qui donne puissance) et 'Al-Mudhill' (Celui qui avilit) sont :",
    "options": [
      "A) Deux aspects de Sa justice",
      "B) Des preuves de Sa souveraineté absolue",
      "C) Des leçons pour les puissants de ce monde",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ces deux noms rappellent que : 1) L'honneur et l'humiliation viennent uniquement d'Allah, 2) Il élève qui Il veut et abaisse qui Il veut, 3) La vraie puissance est celle qu'Allah donne, 4) Les tyrans seront humiliés dans l'au-delà."
  },
  {
    "question": "Le verset 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ' - 'C'est par l'évocation d'Allah que les cœurs s'apaisent' (Ar-Raʿd, 28) est souvent cité comme :",
    "options": [
      "A) Une preuve psychologique des bienfaits du dhikr",
      "B) Une prescription thérapeutique spirituelle",
      "C) Une réponse à l'anxiété existentielle",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset offre une solution divine à l'agitation du cœur : 1) Le dhikr (évocation d'Allah) apporte une paix profonde, 2) C'est une 'thérapie' spirituelle, 3) Il répond au besoin inné de connexion avec le Créateur, 4) C'est une miséricorde pour l'humanité stressée."
  },
  {
    "question": "Le ḥadīth rapporté par Abū Dāwūd où le Prophète ﷺ dit : 'إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ' - 'Allah est Beau et aime la beauté' - concerne :",
    "options": [
      "A) La beauté physique permise",
      "B) La beauté spirituelle et morale",
      "C) L'embellissement licite dans la vie",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth couvre tous les aspects de la beauté : 1) Allah est la source de toute beauté, 2) Il aime que Ses serviteurs soient beaux intérieurement (moralité) et extérieurement (propreté, apparence décente), 3) La beauté est un don à utiliser sans orgueil."
  },
  {
    "question": "L'attribut divin 'Al-Ḥalīm' (Le Très Clément) est souvent mentionné après la désobéissance des gens. Quel verset dit : 'وَلَوْ يُؤَاخِذُ اللَّهُ النَّاسَ بِظُلْمِهِم مَّا تَرَكَ عَلَيْهَا مِن دَابَّةٍ' - 'Si Allah s'en prenait aux gens pour leurs injustices, Il ne laisserait sur terre aucun être vivant' (An-Naḥl, 61) ?",
    "options": [
      "A) Il montre Sa patience (ḥilm)",
      "B) Il retarde le châtiment pour donner le temps du repentir",
      "C) Sa clémence dépasse toute injustice",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset illustre Al-Ḥalīm : 1) Allah retient Son châtiment malgré les péchés, 2) S'Il punissait immédiatement, personne ne survivrait, 3) Cette patience est une opportunité pour se repentir, 4) C'est une immense miséricorde."
  },
  {
    "question": "Le verset 'وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ' (Adh-Dhāriyāt, 56) est parfois mal compris comme signifiant qu'Allah a 'besoin' de l'adoration. La réponse correcte est :",
    "options": [
      "A) Allah n'a besoin de rien, c'est nous qui avons besoin de L'adorer",
      "B) L'adoration est pour notre propre bénéfice spirituel",
      "C) C'est une miséricorde car l'adoration élève l'homme",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Les savants expliquent que ce verset ne signifie pas un besoin divin, mais : 1) Une grâce, car l'adoration purifie l'âme, 2) Une mise en lumière du but de notre existence, 3) Allah nous a créés par sagesse, non par nécessité, 4) C'est un honneur pour l'homme."
  },
  {
    "question": "Le ḥadīth rapporté par At-Tirmidhī où le Prophète ﷺ dit : 'إِنَّ أَفْضَلَ الْعِبَادَةِ انْتِظَارُ الْفَرَجِ' - 'La meilleure des adorations est l'attente du soulagement' - se réfère à :",
    "options": [
      "A) La patience dans l'épreuve avec espoir en Allah",
      "B) L'attente de la victoire divine après l'effort",
      "C) La persévérance dans la difficulté sans désespoir",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth élève l'attente patiente (intizār al-faraj) au rang d'adoration suprême car elle combine : 1) La confiance en Allah, 2) La patience, 3) L'espoir, 4) La persévérance. C'est l'état du croyant dans l'épreuve."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Khabīr' (Le Très-Instruit, le Bien-Informé) insiste sur :",
    "options": [
      "A) La connaissance des réalités cachées",
      "B) La conscience des intentions secrètes",
      "C) La science des subtilités et des détails",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Khabīr est Celui dont la science pénètre les profondeurs : 1) Il connaît le caché comme l'apparent, 2) Il sait ce que dissimulent les cœurs, 3) Aucun détail ne Lui échappe, 4) C'est la science exhaustive et fine."
  },
  {
    "question": "Le verset 'وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا' - 'Il n'y a pas de bête sur terre dont la subsistance n'incombe à Allah' (Hūd, 6) enseigne :",
    "options": [
      "A) La providence universelle",
      "B) L'inutilité de l'angoisse pour la subsistance",
      "C) Que la recherche de la subsistance est une loi naturelle mais la garantie vient d'Allah",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset rassure les croyants : 1) Allah pourvoit à toute créature, 2) Il faut faire l'effort (kasb) mais la garantie vient de Lui, 3) L'anxiété excessive est inutile, 4) C'est une preuve de Sa sagesse dans la création."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'إِنَّ اللَّهَ لَا يَقْبِضُ الْعِلْمَ انْتِزَاعًا يَنْتَزِعُهُ مِنَ الْعِبَادِ' - 'Allah ne reprend pas la science en l'arrachant des serviteurs' - mais comment la reprend-Il ?",
    "options": [
      "A) En prenant les savants par la mort",
      "B) En faisant régner l'ignorance après eux",
      "C) En faisant oublier aux gens la science",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Le ḥadīth complet dit : '...mais Il la reprend en prenant les savants (par la mort). Jusqu'à ce qu'Il ne laisse plus de savants, les gens prendront des chefs ignorants...' C'est un signe de la Fin des Temps."
  },
  {
    "question": "L'attribut divin 'Al-Barr' (Le Bon, le Bienfaisant) est mentionné dans le Coran comme :",
    "options": [
      "A) 'Il est le Pardonneur, le Bienfaisant' (At-Taghābun, 14)",
      "B) 'Notre Seigneur est Plein de clémence et de bienfaisance' (Al-Insān, 9)",
      "C) 'Allah est très doux envers Ses serviteurs' (Ash-Shūrā, 19)",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Barr décrit Allah comme le Bienfaiteur suprême dont la bonté englobe toute la création. Il est source de tout bien (birr), et Ses bienfaits (birr) sont constants, même non mérités."
  },
  {
    "question": "Le verset 'وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ' - 'Il se peut que vous détestiez une chose alors qu'elle est un bien pour vous' (Al-Baqara, 216) est souvent récité pour :",
    "options": [
      "A) Expliquer la sagesse derrière les obligations difficiles",
      "B) Consoler dans les épreuves",
      "C) Rappeler que la perception humaine est limitée",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset enseigne la soumission à la sagesse divine : 1) Ce qui semble pénible (comme le jeûne, le jihad) contient un bien caché, 2) Les épreuves sont des purifications, 3) L'homme ne voit que l'immédiat, Allah voit l'avenir."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'مَا مِنْ مُسْلِمٍ يَغْرِسُ غَرْسًا أَوْ يَزْرَعُ زَرْعًا فَيَأْكُلُ مِنْهُ طَيْرٌ أَوْ إِنْسَانٌ أَوْ بَهِيمَةٌ إِلَّا كَانَ لَهُ بِهِ صَدَقَةٌ' - 'Pas un musulman qui plante un arbre... sans que cela ne soit une aumèse pour lui' - montre :",
    "options": [
      "A) L'écologie comme acte de foi",
      "B) La rétribution pour tout bienfait aux créatures",
      "C) Que l'Islam encourage la productivité utile",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth magnifique relie foi et responsabilité environnementale : 1) Planter est un acte d'adoration, 2) Tout être qui en bénéficie génère une récompense, 3) C'est une vision durable et bienfaisante de l'exploitation de la terre."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Mughnī' (Celui qui confère la suffisance) est lié à :",
    "options": [
      "A) La richesse spirituelle qui dispense des biens mondains",
      "B) Le fait qu'Allah rend indépendant qui Il veut",
      "C) La satisfaction (qanāʿa) comme trésor intérieur",
      "D) Toutes ces réponses"
    ],
    "explanation": "Réponse D : Al-Mughnī est Celui qui accorde la suffisance complète : matérielle, spirituelle, psychologique. La vraie richesse est le contentement (ghinā) par Allah, qui rend indépendant de tout autre."
  },
  {
    "question": "Le verset 'وَأْمُرْ أَهْلَكَ بِالصَّلَاةِ وَاصْطَبِرْ عَلَيْهَا' - 'Ordonne la prière à ta famille et fais-la avec persévérance' (ṬāHā, 132) s'adresse au Prophète ﷺ mais s'applique :",
    "options": [
      "A) Aux pères de famille en particulier",
      "B) À la responsabilité de l'éducation religieuse",
      "C) À l'importance de la prière en communauté familiale",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset établit un principe éducatif : 1) Le chef de famille doit veiller à la prière des siens, 2) L'éducation religieuse commence par la prière, 3) La persévérance (iṣṭibār) est nécessaire, 4) C'est un devoir prophétique et parental."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ' - 'Le monde est une prison pour le croyant et un paradis pour le mécréant' - signifie :",
    "options": [
      "A) Le croyant se sent étranger dans ce monde éphémère",
      "B) Le mécréant jouit sans scrupules",
      "C) La vraie délivrance et le vrai plaisir sont dans l'au-delà",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth décrit la différence de perspective : 1) Le croyant se restreint par la loi divine, comme en prison, visant l'au-delà, 2) Le mécréant prend ses désirs pour paradis, 3) La rétribution inversera les situations."
  },
  {
    "question": "L'attribut divin 'Al-Jawād' (Le Très Généreux) bien que non mentionné textuellement dans le Coran comme nom propre, est établi par :",
    "options": [
      "A) Les nombreux versets sur la générosité d'Allah",
      "B) Les ḥadīths comme 'Allah est Généreux et aime la générosité'",
      "C) C'est un attribut nécessaire de Sa perfection",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Jawād est considéré comme un nom d'Allah car : 1) La générosité (jūd) Lui est attribuée dans les textes, 2) C'est un attribut de perfection, 3) Les ḥadīths l'utilisent, 4) Il est impliqué dans des noms comme Al-Karīm, Al-Wahhāb."
  },
  {
    "question": "Le verset 'إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ' - 'Seuls les savants parmi Ses serviteurs craignent Allah' (Fāṭir, 28) établit un lien entre :",
    "options": [
      "A) La connaissance et la crainte pieuse (khashya)",
      "B) La science authentique et l'humilité devant Allah",
      "C) Le fait que plus on connaît Allah, plus on Le craint",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset montre que la vraie science (de la création et du Créateur) mène naturellement à la crainte révérentielle (khashya), qui est une forme élevée de conscience de la grandeur divine. Plus on connaît Allah, plus on est humble et pieux."
  },
  {
    "question": "Le ḥadīth rapporté par Al-Bukhārī où le Prophète ﷺ dit : 'إِنَّ اللَّهَ لَا يَنْسَى' - 'Allah n'oublie pas' - fut dit en réponse à :",
    "options": [
      "A) Une question sur l'oubli divin",
      "B) Un homme qui craignait que ses bonnes actions soient oubliées",
      "C) Une affirmation que les péchés seront pardonnés sans condition",
      "D) Une interrogation sur la préservation des actes"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce ḥadīth fut prononcé pour rassurer un bédouin qui demandait si Allah oubliait les bonnes actions. Le Prophète ﷺ répondit : 'Allah n'oublie pas', puis récita le verset 'Nous n'omettons rien dans le Livre' (Al-Anʿām, 38)."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Muqtasim' (Celui qui divise équitablement) n'apparaît pas textuellement mais est dérivé du verset : 'أَهُمْ يَقْسِمُونَ رَحْمَتَ رَبِّكَ' - 'Est-ce eux qui divisent la miséricorde de ton Seigneur ?' (Az-Zukhruf, 32). Cela montre :",
    "options": [
      "A) Qu'Allah seul répartit les dons comme Il veut",
      "B) Que les humains ne peuvent contrôler la providence",
      "C) La sagesse derrière les différences entre les gens",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce concept enseigne qu'Allah est le Seul à répartir les grâces (richesses, talents, guidance) selon Sa sagesse infinie. Les humains doivent accepter ce partage divin sans jalousie malsaine, car chacun reçoit ce qui lui convient."
  },
  {
    "question": "Le verset 'وَلَا تَنَازَعُوا فَتَفْشَلُوا وَتَذْهَبَ رِيحُكُمْ' - 'Ne vous disputez pas, sinon vous fléchirez et perdrez votre force' (Al-Anfāl, 46) fut révélé concernant :",
    "options": [
      "A) La bataille d'Uḥud",
      "B) La bataille de Badr",
      "C) La bataille du Fossé",
      "D) La bataille de Ḥunayn"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce verset fut révélé après Badr, rappelant aux musulmans que leur victoire était due à l'unité et à l'obéissance. Il établit un principe permanent : la discorde affaiblit la communauté, l'unité la renforce."
  },
  {
    "question": "Le ḥadīth rapporté par Muslim où le Prophète ﷺ dit : 'إِنَّ أَحَبَّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ' - 'Les actes les plus aimés d'Allah sont ceux qui sont permanents, même s'ils sont peu nombreux' - encourage :",
    "options": [
      "A) La régularité dans l'adoration",
      "B) Les petites actions constantes plutôt que les grandes irrégulières",
      "C) La persévérance (istimrār)",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth enseigne la sagesse spirituelle : 1) Mieux vaut lire un peu de Coran chaque jour que beaucoup une fois par mois, 2) La constance construit la relation avec Allah, 3) Les petites habitudes pieuses transforment la vie, 4) C'est plus facile à maintenir."
  },
  {
    "question": "L'attribut divin 'Al-Muhaymin' (Le Surveillant, le Garant) apparaît dans le verset du Trône. Selon Ibn Al-Qayyim, il inclut :",
    "options": [
      "A) La préservation de la création",
      "B) Le témoignage sur les actions des serviteurs",
      "C) La garantie de l'accomplissement de Ses promesses",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ibn Al-Qayyim explique qu'Al-Muhaymin combine : surveillance, protection, témoignage, garantie. C'est Celui qui observe toute chose, préserve l'ordre, témoigne des actes, et assure l'exécution de Sa volonté."
  },
  {
    "question": "Le verset 'وَمَا كَانَ اللَّهُ لِيُعَذِّبَهُمْ وَأَنتَ فِيهِمْ' - 'Allah n'est pas pour les châtier alors que tu es parmi eux' (Al-Anfāl, 33) montre :",
    "options": [
      "A) La protection divine par la présence du Prophète ﷺ",
      "B) Une forme d'intercession (shafāʿa) de son vivant",
      "C) Que le châtiment collectif est retardé par la présence des justes",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset révèle une loi divine : la présence des pieux (en particulier des prophètes) protège une communauté du châtiment immédiat. C'est une miséricorde pour donner le temps de se repentir."
  },
  {
    "question": "Le ḥadīth rapporté par At-Tirmidhī où le Prophète ﷺ dit : 'إِنَّ اللَّهَ حَيِيٌّ كَرِيمٌ يَسْتَحْيِي إِذَا رَفَعَ الرَّجُلُ إِلَيْهِ يَدَيْهِ أَنْ يَرُدَّهُمَا صِفْرًا' - 'Allah est Pudique et Généreux, Il a honte, quand un homme lève les mains vers Lui, de les renvoyer vides' - concerne :",
    "options": [
      "A) L'exaucement des invocations",
      "B) La générosité divine inépuisable",
      "C) L'encouragement à multiplier les duʿāʾ",
      "D) Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce ḥadīth magnifique encourage à invoquer Allah avec confiance : 1) Il répond toujours, d'une manière ou d'une autre, 2) Sa 'pudeur' (ḥayāʾ) est une métaphore de Sa générosité, 3) Il ne laisse pas le suppliant sans réponse."
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Muṣawwir' (Le Formateur) est le troisième d'une série avec 'Al-Khāliq' et 'Al-Bāriʾ'. Quelle sourate les mentionne ensemble ?",
    "options": [
      "A) Al-Ḥashr, 24",
      "B) Al-Aʿrāf, 54",
      "C) Al-Muʾmin, 62",
      "D) Al-Ḥijr, 28"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : 'C'est Lui, Allah, le Créateur (Al-Khāliq), le Producteur (Al-Bāriʾ), le Formateur (Al-Muṣawwir). À Lui les plus beaux noms.' (Al-Ḥashr, 24). Cette triade décrit les étapes de la création : décret, production, mise en forme."
  },
  {
    "question": "Le verset 'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ' - 'Ma réussite ne dépend que d'Allah' (Hūd, 88) fut prononcé par quel prophète ?",
    "options": [
      "A) Mūsā",
      "B) Shuʿayb",
      "C) Yūnus",
      "D) Hūd"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ces paroles sont celles du prophète Shuʿayb (Jéthro), adressées à son peuple. Elles expriment une vérité universelle : toute réussite (tawfīq) – dans la guidance, les actes, la réforme – vient uniquement d'Allah. C'est un principe de dépendance spirituelle."
  },
  {
    "question": "Dans le ḥadīth rapporté par Muslim où le Prophète ﷺ décrit la foi comme 's'usant dans le cœur', que conseille-t-il spécifiquement de faire pour la renouveler ?",
    "options": [
      "Augmenter les prières surérogatoires",
      "Lire plus de Coran",
      "Demander à Allah de renouveler la foi",
      "S'isoler pour méditer"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Le ḥadīth dit : 'La foi s'use dans le cœur à l'instar du vêtement qui s'use. Demandez donc à Allah de renouveler votre foi.' (rapporté par Al-Ḥākim et authentifié)."
  },
  {
    "question": "Le terme 'Al-ʿAql' (la raison) est défini par Al-Jurjānī dans 'At-Taʿrīfāt' comme étant principalement :",
    "options": [
      "Une substance spirituelle unie au corps",
      "La lumière dans le cœur distinguant le vrai du faux",
      "La faculté par laquelle les vérités des choses sont comprises",
      "Toutes ces définitions à la fois"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Jurjānī donne plusieurs définitions complémentaires de la raison, montrant sa nature complexe comme substance spirituelle, lumière du discernement, et faculté de compréhension."
  },
  {
    "question": "Le verset 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ' ('Et lorsque Mes serviteurs t'interrogent sur Moi, Je suis proche') est directement lié à quelle pratique spirituelle ?",
    "options": [
      "La prière (ṣalāt)",
      "L'invocation (duʿāʾ)",
      "Le jeûne (ṣawm)",
      "L'aumône (zakāt)"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce verset (Al-Baqara, 186) fut révélé concernant l'invocation. Il poursuit : 'Je réponds à l'appel de celui qui M'invoque quand il M'invoque.'"
  },
  {
    "question": "Parmi les noms d'Allah, 'Al-Muʿīd' (Celui qui redonne existence) se rapporte spécifiquement à :",
    "options": [
      "La recréation après la mort",
      "La répétition des cycles naturels",
      "Le retour des âmes après le sommeil",
      "La résurrection des morts"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Al-Muʿīd est Celui qui redonne existence après la mort, c'est-à-dire la Résurrection. C'est l'attribut de la recréation totale au Jour Dernier."
  },
  {
    "question": "Dans le ḥadīth de Jibrīl, quelle est la réponse du Prophète ﷺ lorsqu'on lui demande 'Informe-moi sur l'Heure (du Jugement)' ?",
    "options": [
      "Elle arrivera quand la lune se fendra",
      "Celui qui est interrogé n'en sait pas plus que celui qui l'interroge",
      "Ses signes sont la venue de l'Antéchrist",
      "Allah seul la connaît"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : La réponse exacte est : 'Celui qui est interrogé n'en sait pas plus que celui qui l'interroge.' (rapporté par Muslim). Cela montre que même le Prophète ﷺ ne connaissait pas le moment précis."
  },
  {
    "question": "Le concept de 'Al-Ghayb' (l'invisible) inclut tous ces éléments SAUF :",
    "options": [
      "Les anges",
      "Le destin futur",
      "Les microbes (non visibles à l'œil nu)",
      "L'essence d'Allah"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Les microbes, bien qu'invisibles sans microscope, font partie du monde physique observable avec des instruments. Al-Ghayb désigne ce qui est absolument imperceptible, même avec des outils (comme les anges, le destin, l'essence divine)."
  },
  {
    "question": "Quel verset coranique est souvent appelé 'Āyat al-Kursī' et contient les noms Al-Ḥayy et Al-Qayyūm ?",
    "options": [
      "Al-Baqara, 255",
      "Āl ʿImrān, 18",
      "Al-Ḥadīd, 3",
      "Al-Ikhlāṣ, 1-4"
    ],
    "correctAnswer": 0,
    "explanation": "Réponse A : Āyat al-Kursī est le verset 255 de la sourate Al-Baqara. Il commence par 'Allah, point de divinité à part Lui, Le Vivant (Al-Ḥayy), Celui qui subsiste par Lui-même (Al-Qayyūm).'"
  },
  {
    "question": "Selon la croyance sunnite, comment doit-on comprendre la parole du Prophète ﷺ 'Allah descend au dernier tiers de la nuit' ?",
    "options": [
      "Une descente physique comme celle des créatures",
      "Une métaphore pour l'exaucement des prières nocturnes",
      "Une descente réelle qui convient à Sa majesté, sans comment",
      "Une allégorie de Sa proximité avec les dormeurs"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Les sunnites croient à la réalité de cette descente (comme affirmé dans le ḥadīth authentique), mais sans chercher à comprendre le 'comment' (bila kayf), sans assimilation aux créatures, et sans nier l'attribut."
  },
  {
    "question": "Parmi ces affirmations sur les anges, laquelle est incorrecte ?",
    "options": [
      "Ils sont créés de lumière",
      "Ils peuvent prendre forme humaine",
      "Ils ont un libre arbitre comme les humains",
      "Ils ne mangent ni ne boivent"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Les anges n'ont PAS de libre arbitre. Ils sont créés pour obéir uniquement et ne peuvent désobéir. C'est une différence essentielle avec les humains et les jinns."
  },
  {
    "question": "Le verset 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا' ('Allah n'impose à aucune âme une charge supérieure à sa capacité') établit quel principe juridique et théologique ?",
    "options": [
      "Le principe de la facilité (taysīr) dans la Loi",
      "L'absence de responsabilité pour les fous et les enfants",
      "L'adaptation des obligations aux capacités individuelles",
      "Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : Ce verset (Al-Baqara, 286) fonde plusieurs principes : 1) Les obligations sont proportionnées aux capacités, 2) Les difficultés entraînent des allègements, 3) La justice divine ne demande pas l'impossible, 4) C'est une miséricorde pour la communauté."
  },
  {
    "question": "Dans la classification des branches de la foi (furūʿ al-īmān), laquelle de ces vertus est explicitement citée comme faisant partie de la foi dans un ḥadīth authentique ?",
    "options": [
      "La patience (aṣ-ṣabr)",
      "La gratitude (ash-shukr)",
      "La pudeur (al-ḥayāʾ)",
      "La sincérité (al-ikhlāṣ)"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Le ḥadīth rapporté par Muslim dit : 'La pudeur (al-ḥayāʾ) est une branche de la foi.' C'est l'une des vertus explicitement reliées à la foi dans les textes."
  },
  {
    "question": "Quelle est la différence fondamentale entre 'Al-ʿIlm' (la science) comme attribut divin et la science humaine ?",
    "options": [
      "La science divine est acquise, la science humaine innée",
      "La science divine est limitée, la science humaine illimitée",
      "La science divine est éternelle et exhaustive, la science humaine limitée et partielle",
      "Il n'y a pas de différence, car l'homme apprend d'Allah"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : La science d'Allah (ʿIlm) est : 1) Éternelle (sans commencement), 2) Exhaustive (rien ne Lui échappe), 3) Sans apprentissage. La science humaine est : 1) Acquise, 2) Limitée, 3) Partielle, 4) Sujette à l'oubli."
  },
  {
    "question": "Le ḥadīth 'Les actions ne valent que par les intentions' est rapporté par Al-Bukhārī en introduction de son recueil. Quel est son statut dans les sciences islamiques ?",
    "options": [
      "Un quart de la science selon Ash-Shāfiʿī",
      "Le pivot de la religion",
      "Un principe fondamental du fiqh et de la spiritualité",
      "Toutes ces réponses"
    ],
    "correctAnswer": 3,
    "explanation": "Réponse D : L'imam Ash-Shāfiʿī a dit que ce ḥadīth représente le tiers de la science. D'autres savants l'ont appelé 'le pivot de l'Islam'. Il établit que la valeur des actes dépend de l'intention sincère pour Allah."
  },
  {
    "question": "Parmi les noms d'Allah, 'As-Samīʿ' (Celui qui entend) et 'Al-Baṣīr' (Celui qui voit) sont des attributs :",
    "options": [
      "D'action (ṣifāt fiʿliyya)",
      "De l'essence (ṣifāt dhātiyya)",
      "Négatifs (ṣifāt salbiyya)",
      "De perfection (ṣifāt kamāliyya)"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : As-Samīʿ et Al-Baṣīr sont des attributs de l'essence (ṣifāt dhātiyya), c'est-à-dire qu'ils font partie de l'essence divine éternellement, non pas qu'Allah 'devient' entendant ou voyant à un moment donné."
  },
  {
    "question": "Le verset 'وَمَا خَلَقْنَا السَّمَاءَ وَالْأَرْضَ وَمَا بَيْنَهُمَا بَاطِلًا' ('Nous n'avons pas créé le ciel et la terre... en vain') répond directement à quelle question existentielle ?",
    "options": [
      "Comment l'univers a-t-il commencé ?",
      "Quel est le but de notre existence ?",
      "Qui a créé l'univers ?",
      "Quand la fin du monde arrivera-t-elle ?"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ce verset (Ṣād, 27) affirme que la création a un sens et un but : l'adoration d'Allah et l'épreuve. C'est une réponse au doute sur la finalité de l'existence."
  },
  {
    "question": "Dans le ḥadīth des 'sept catégories protégées par l'ombre d'Allah', laquelle de ces personnes n'est PAS mentionnée ?",
    "options": [
      "Un jeune qui a grandi dans l'adoration",
      "Un savant qui enseigne la science",
      "Un homme qui donne l'aumône secrètement",
      "Un riche qui dépense dans le sentier d'Allah"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le ḥadīth (rapporté par Al-Bukhārī et Muslim) mentionne : 1) Un dirigeant juste, 2) Un jeune élevé dans l'adoration, 3) Un homme dont le cœur est attaché aux mosquées, 4) Deux hommes qui s'aiment en Allah, 5) Un homme invité par une femme et qui dit 'Je crains Allah', 6) Un donneur d'aumône cachée, 7) Un qui invoque Allah en pleurant. Le 'savant qui enseigne' n'est pas explicitement mentionné dans cette liste."
  },
  {
    "question": "Quel attribut d'Allah est décrit comme 'Celui dont toute chose a besoin, et qui n'a besoin de rien' ?",
    "options": [
      "Al-Ghanī",
      "As-Samad",
      "Al-Wāḥid",
      "Al-Qahhār"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : As-Samad (souvent traduit par 'Le Maître absolu') est expliqué par Ibn ʿAbbās comme : 'Le Seigneur à la souveraineté parfaite... Celui dont toute chose a besoin, qui ne mange pas, ne boit pas, et qui ne meurt pas.'"
  },
  {
    "question": "Le principe de 'At-Tawfīq' (la réussite accordée par Allah) est illustré par la parole de quel prophète : 'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ' ('Ma réussite ne dépend que d'Allah') ?",
    "options": [
      "Mūsā",
      "Shuʿayb",
      "ʿĪsā",
      "Ibrāhīm"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Ces paroles sont celles du prophète Shuʿayb (Jéthro) dans le Coran (Hūd, 88). Elles expriment une dépendance totale envers Allah pour toute réussite dans la guidance et les actions."
  },
  {
    "question": "La croyance en 'Al-Malaʾika' (les anges) inclut tous ces éléments SAUF :",
    "options": [
      "Croire qu'ils sont des êtres obéissants",
      "Croire qu'ils sont créés de lumière",
      "Croire qu'ils partagent la divinité avec Allah",
      "Croire en leurs fonctions spécifiques"
    ],
    "correctAnswer": 2,
    "explanation": "Réponse C : Croire que les anges partagent la divinité serait du shirk (polythéisme). La foi correcte aux anges inclut : 1) Leur existence, 2) Leur obéissance absolue, 3) Leur création de lumière, 4) Leurs fonctions, 5) Qu'ils sont des serviteurs, non des divinités."
  },
  {
    "question": "Quelle sourate du Coran est décrite par le Prophète ﷺ comme 'équivalant au tiers du Coran' dans un ḥadīth authentique ?",
    "options": [
      "Al-Fātiḥa",
      "Al-Ikhlāṣ",
      "Al-Falaq",
      "An-Nās"
    ],
    "correctAnswer": 1,
    "explanation": "Réponse B : Le ḥadīth rapporté par Al-Bukhārī dit : 'Dis : Il est Allah, Unique (sourate Al-Ikhlāṣ) équivaut au tiers du Coran.' Cela car elle contient l'essence du Tawḥīd."
  }
];


console.log(`${quizData.length} questions chargées avec succès !`);