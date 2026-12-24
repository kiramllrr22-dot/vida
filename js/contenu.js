// contenu pédagogique (public, rien de personnel ici : l'histoire, les surprises et les missions sont dans la base).
// mots : [español, français, italien]. quiz : [question, bonne réponse, mauvaises…, pourquoi].
window.ETAPES = [
  { id: 'bebe', nom: 'bébé', sous: 'les premiers sons' },
  { id: 'nino', nom: 'enfant', sous: 'bêtises, secrets et vacances' },
  { id: 'ado', nom: 'jeunesse', sous: 'musique et argot', bientot: true },
  { id: 'encuentro', nom: 'la rencontre', sous: 'disquettes et premiers rendez-vous' },
  { id: 'boda', nom: 'le mariage', sous: 'la famille et la fête', bientot: true },
  { id: 'panama', nom: 'panama', sous: 'le grand voyage' },
  { id: 'perrito', nom: 'le chiot et la suite', sous: 'les projets', bientot: true },
  { id: 'viejitos', nom: 'petits vieux', sous: 'souvenirs et rêves', bientot: true },
];

window.UNITES = {
  bebe: [
    { titre: 'les premiers sons',
      lecon: { regle: 'les lettres se ressemblent, les sons non. en espagnol d’amérique latine, « ce », « ci » et « z » se disent comme un s. « ge », « gi » et « j » se soufflent du fond de la gorge. et « ch » se dit « tch », jamais « k ».',
        ex: [['cena (tchéna)', 'cena (séna)', 'souper'], ['gente (djènté)', 'gente (hènté)', 'les gens'], ['che (ké)', 'leche (létché)', 'lait'], ['questo (kwésto)', 'queso (késo)', 'fromage']] },
      quiz: [
        ['comment se dit le « c » de « cena » en espagnol latino ?', 's', 'tch', 'k', 'devant e et i, c se dit s. « tch », c’est l’italien.'],
        ['quel mot contient le son « tch » ?', 'leche', 'cielo', 'queso', 'le son tch s’écrit ch en espagnol.'],
        ['« que » se dit…', 'ké', 'kwé', 'tché', 'le u de que et qui est muet, contrairement à l’italien.'],
        ['le « h » de « hola »…', 'ne se prononce pas', 'se souffle', 'se dit k', 'le h est toujours muet. c’est le j qui se souffle.'],
        ['le son italien « gn » s’écrit en espagnol…', 'ñ', 'gn', 'nn', 'comme dans sueño, niño, mañana.'],
      ],
      mots: [['la leche', 'le lait', 'latte'], ['el agua', 'l’eau', 'acqua'], ['el tetero', 'le biberon', 'biberon'], ['el sueño', 'le sommeil, le rêve', 'sonno'], ['el ojo', 'l’œil', 'occhio'], ['la boca', 'la bouche', 'bocca'], ['la nariz', 'le nez', 'naso'], ['llorar', 'pleurer', 'piangere']],
      ecoute: ['el bebé tiene mucho sueño', 'quiero leche, no agua', 'el bebé llora toda la noche'],
      dialogue: [['a', '¿por qué llora el bebé?', 'pourquoi le bébé pleure ?'], ['b', 'tiene hambre.', 'il a faim.'], ['a', '¿le diste el tetero?', 'tu lui as donné le biberon ?'], ['b', 'sí, pero quiere más leche.', 'oui, mais il veut plus de lait.'], ['a', '¿y ahora qué hacemos?', 'et maintenant on fait quoi ?'], ['b', 'cantar. y no dormir.', 'chanter. et ne pas dormir.']],
      parler: [['tengo sueño.', 'j’ai sommeil.'], ['tengo hambre y quiero queso.', 'j’ai faim et je veux du fromage.'], ['el bebé tiene los ojos de su mamá.', 'le bébé a les yeux de sa maman.']] },

    { titre: 'compter et colorier',
      lecon: { regle: 'en italien, le pluriel change la dernière voyelle. en espagnol, on ajoute simplement un -s après une voyelle et -es après une consonne. si tu entends un pluriel en -i, c’est l’italien qui revient.',
        ex: [['i libri rossi', 'los libros rojos', 'les livres rouges'], ['le case', 'las casas', 'les maisons'], ['i colori', 'los colores', 'les couleurs']] },
      quiz: [
        ['« les livres » se dit…', 'los libros', 'los libri', 'i libros', 'article en -s, nom en -s.'],
        ['le pluriel de « color » est…', 'colores', 'colors', 'colori', 'après une consonne, on ajoute -es.'],
        ['lequel est espagnol ?', 'rojo', 'rosso', 'giallo', 'rosso et giallo sont italiens : rojo et amarillo.'],
        ['8 se dit…', 'ocho', 'otto', 'octo', 'otto est italien.'],
        ['« deux yeux bleus » se dit…', 'dos ojos azules', 'due ojos azul', 'dos ojos azuli', 'l’adjectif s’accorde : azul, azules.'],
      ],
      mots: [['siete', 'sept', 'sette'], ['ocho', 'huit', 'otto'], ['nueve', 'neuf (9)', 'nove'], ['diez', 'dix', 'dieci'], ['rojo', 'rouge', 'rosso'], ['amarillo', 'jaune', 'giallo'], ['azul', 'bleu', 'blu'], ['blanco', 'blanc', 'bianco']],
      ecoute: ['tengo siete carros rojos', 'los ojos azules son lindos', 'hay diez globos amarillos'],
      dialogue: [['a', '¿cuántos carritos tienes?', 'tu as combien de petites voitures ?'], ['b', 'tengo ocho.', 'j’en ai huit.'], ['a', '¿y de qué color son?', 'et elles sont de quelle couleur ?'], ['b', 'cinco rojos y tres azules.', 'cinq rouges et trois bleues.'], ['a', '¿me prestas uno?', 'tu m’en prêtes une ?'], ['b', 'no. son todos míos.', 'non. elles sont toutes à moi.']],
      parler: [['tengo dos hermanos.', 'j’ai deux frères et sœurs.'], ['las flores son amarillas.', 'les fleurs sont jaunes.'], ['quiero el globo rojo.', 'je veux le ballon rouge.']] },

    { titre: 'ma petite maison',
      lecon: { regle: 'quatre articles suffisent : el, la, los, las. pas de « il », pas de « gli ». attention à « lo » : en espagnol, ce n’est pas un article devant un nom, il veut dire « le » dans « je le vois ».',
        ex: [['il letto', 'la cama', 'le lit'], ['lo specchio', 'el espejo', 'le miroir'], ['gli amici', 'los amigos', 'les amis'], ['lo vedo', 'lo veo', 'je le vois']] },
      quiz: [
        ['« le miroir » se dit…', 'el espejo', 'lo espejo', 'il espejo', '« lo » ne va jamais devant un nom comme celui-ci.'],
        ['« les amis » se dit…', 'los amigos', 'gli amigos', 'los amici', 'los + pluriel en -s.'],
        ['« je le vois » se dit…', 'lo veo', 'el veo', 'il veo', 'ici, lo est un pronom : c’est juste.'],
        ['« la table » (pour manger) se dit…', 'la mesa', 'la tabla', 'el tavolo', 'tavolo est italien, et tabla veut dire planche.'],
        ['« une couverture » au venezuela…', 'una cobija', 'una coperta', 'una cubierta', 'cobija est le mot de tous les jours.'],
      ],
      mots: [['la cama', 'le lit', 'letto'], ['la mesa', 'la table', 'tavolo'], ['la silla', 'la chaise', 'sedia'], ['la ventana', 'la fenêtre', 'finestra'], ['la puerta', 'la porte', 'porta'], ['la cocina', 'la cuisine', 'cucina'], ['el juguete', 'le jouet', 'giocattolo'], ['la cobija', 'la couverture', 'coperta']],
      ecoute: ['los juguetes están debajo de la cama', 'cierra la ventana, por favor', 'la mesa está en la cocina'],
      dialogue: [['a', '¿dónde está el osito?', 'où est le nounours ?'], ['b', 'está debajo de la cama.', 'il est sous le lit.'], ['a', '¿y la cobija?', 'et la couverture ?'], ['b', 'no sé. búscala en la cocina.', 'je sais pas. cherche-la à la cuisine.'], ['a', '¿en la cocina?', 'à la cuisine ?'], ['b', 'sí, encima de la mesa.', 'oui, sur la table.']],
      parler: [['¿dónde están mis juguetes?', 'où sont mes jouets ?'], ['la puerta está abierta.', 'la porte est ouverte.'], ['no lo veo.', 'je ne le vois pas.']] },
  ],

  nino: [
    { titre: 'quand j’étais petit',
      lecon: { regle: 'pour raconter l’enfance, on utilise l’imparfait. les verbes en -ar font -aba, les autres font -ía. le « v » italien disparaît : « avevo » devient « tenía ». trois irréguliers seulement : era, iba, veía.',
        ex: [['parlavo', 'hablaba', 'je parlais'], ['avevo', 'tenía', 'j’avais'], ['ero piccolo', 'era pequeño', 'j’étais petit'], ['andavamo', 'íbamos', 'nous allions']] },
      quiz: [
        ['« j’avais un chien » se dit…', 'tenía un perro', 'teneva un perro', 'había un perro', 'había veut dire « il y avait ».'],
        ['« quand j’étais petit » se dit…', 'cuando era pequeño', 'cuando ero pequeño', 'quando era piccolo', 'era, avec un a, pour je et pour il.'],
        ['« nous jouions » se dit…', 'jugábamos', 'jugavamos', 'giocábamos', 'verbe en -ar : -ábamos, avec un b.'],
        ['« nous allions » se dit…', 'íbamos', 'andávamos', 'vamos', 'ir est irrégulier : iba, ibas, iba, íbamos, iban.'],
        ['« prohibido » veut dire…', 'interdit', 'prévu', 'offert', 'vietato est italien.'],
      ],
      mots: [['el perro', 'le chien', 'cane'], ['ladrar', 'aboyer', 'abbaiare'], ['prohibido', 'interdit', 'vietato'], ['el cuarto', 'la chambre', 'camera'], ['pegar', 'coller', 'incollare'], ['robar', 'voler (dérober)', 'rubare'], ['la plata', 'l’argent (les sous)', 'soldi'], ['esconder', 'cacher', 'nascondere']],
      ecoute: ['cuando era pequeño tenía un cuarto azul', 'mi hermana siempre entraba sin tocar', 'yo escondía mi plata debajo de la cama'],
      dialogue: [['a', '¿cómo eras de pequeño?', 'tu étais comment, petit ?'], ['b', 'era tranquilo. leía muchos cómics.', 'j’étais calme. je lisais beaucoup de bd.'], ['a', '¿y peleabas con tus hermanos?', 'et tu te disputais avec tes frères et sœurs ?'], ['b', 'claro, todos los días.', 'bien sûr, tous les jours.'], ['a', '¿por qué?', 'pourquoi ?'], ['b', 'porque me robaban la plata.', 'parce qu’ils me volaient mes sous.']],
      parler: [['cuando era pequeño, leía cómics.', 'quand j’étais petit, je lisais des bd.'], ['no podían entrar en mi cuarto.', 'ils ne pouvaient pas entrer dans ma chambre.'], ['éramos tres hermanos.', 'nous étions trois frères et sœurs.']] },

    { titre: 'mon confident',
      lecon: { regle: 'l’italien met un article devant le possessif : « il mio coniglio ». l’espagnol, comme le français, n’en met jamais : « mi conejo ». et pour rendre un mot tout mignon, -ino devient -ito.',
        ex: [['il mio coniglio', 'mi conejo', 'mon lapin'], ['i miei nonni', 'mis abuelos', 'mes grands-parents'], ['la nostra casa', 'nuestra casa', 'notre maison'], ['coniglino', 'conejito', 'petit lapin']] },
      quiz: [
        ['« mon lapin » se dit…', 'mi conejo', 'el mi conejo', 'mi coniglio', 'jamais d’article devant mi, tu, su.'],
        ['« mes grands-parents » se dit…', 'mis abuelos', 'mis nonos', 'los mis abuelos', 'nonni reste en italie.'],
        ['« un petit lapin » se dit…', 'un conejito', 'un conejino', 'un conillo', '-ito, -ita : à utiliser sans modération.'],
        ['« no me molestes » veut dire…', 'ne m’embête pas', 'ne me frappe pas', 'ne me mens pas', 'molestar est bien plus doux que « molester ».'],
        ['« il m’écoutait » se dit…', 'me escuchaba', 'me ascoltaba', 'me sentía', 'sentire (entendre) est italien. sentir, c’est ressentir.'],
      ],
      mots: [['el conejo', 'le lapin', 'coniglio'], ['escuchar', 'écouter', 'ascoltare'], ['callarse', 'se taire', 'tacere'], ['molestar', 'embêter', 'disturbare'], ['contar', 'raconter', 'raccontare'], ['la oreja', 'l’oreille', 'orecchio'], ['los abuelos', 'les grands-parents', 'nonni'], ['la zanahoria', 'la carotte', 'carota']],
      ecoute: ['mi conejo me escuchaba y no decía nada', 'mis abuelos tenían dos perros', 'te cuento un secreto si te callas'],
      dialogue: [['a', '¿tenías animales?', 'tu avais des animaux ?'], ['b', 'sí, tenía un conejo.', 'oui, j’avais un lapin.'], ['a', '¿y jugabas con él?', 'et tu jouais avec lui ?'], ['b', 'le contaba todos mis secretos.', 'je lui racontais tous mes secrets.'], ['a', '¿y qué te decía?', 'et il te disait quoi ?'], ['b', 'nada. por eso era mi mejor amigo.', 'rien. c’est pour ça que c’était mon meilleur ami.']],
      parler: [['mi conejo sabía escuchar.', 'mon lapin savait écouter.'], ['déjame en paz, por favor.', 'laisse-moi tranquille, s’il te plaît.'], ['te voy a contar un secreto.', 'je vais te raconter un secret.']] },

    { titre: 'les dimanches',
      lecon: { regle: 'en espagnol, tous les jours sont masculins, même le dimanche. « la domenica » devient « los domingos » quand c’est une habitude. et « presto » ne veut pas dire tôt : tôt se dit « temprano ».',
        ex: [['la domenica', 'los domingos', 'le dimanche (chaque)'], ['presto', 'temprano', 'tôt'], ['la macchina', 'el carro', 'la voiture'], ['i genitori', 'los padres', 'les parents']] },
      quiz: [
        ['« le dimanche, on se levait tôt » se dit…', 'los domingos nos levantábamos temprano', 'la dominga nos levantábamos presto', 'los domingos nos levantábamos presto', 'jours masculins, et tôt = temprano.'],
        ['« te presto mi libro » veut dire…', 'je te prête mon livre', 'j’aurai vite mon livre', 'je te donne mon livre', 'presto, c’est « je prête ».'],
        ['au venezuela, la voiture se dit…', 'el carro', 'la máquina', 'la macchina', 'una máquina est une machine.'],
        ['un jus de fruits au venezuela…', 'un jugo', 'un suco', 'un juso', 'succo est italien.'],
        ['« mes parents » se dit…', 'mis padres', 'mis genitores', 'mis parientes', 'faux ami : parientes, c’est toute la famille.'],
      ],
      mots: [['el domingo', 'le dimanche', 'domenica'], ['temprano', 'tôt', 'presto'], ['la iglesia', 'l’église', 'chiesa'], ['los padres', 'les parents', 'genitori'], ['el carro', 'la voiture', 'macchina'], ['el jugo', 'le jus', 'succo'], ['el desayuno', 'le petit déjeuner', 'colazione'], ['despertarse', 'se réveiller', 'svegliarsi']],
      ecoute: ['los domingos nos despertábamos temprano', 'tomábamos un jugo en el carro', 'a veces comíamos una hamburguesa en el camino'],
      dialogue: [['a', '¿qué hacían los domingos?', 'vous faisiez quoi le dimanche ?'], ['b', 'íbamos a la iglesia, todos juntos.', 'on allait à l’église, tous ensemble.'], ['a', '¿y te despertabas temprano?', 'et tu te réveillais tôt ?'], ['b', 'sí, demasiado temprano.', 'oui, trop tôt.'], ['a', '¿y el desayuno?', 'et le petit déjeuner ?'], ['b', 'un jugo en el carro.', 'un jus dans la voiture.']],
      parler: [['los domingos íbamos todos juntos.', 'le dimanche, on y allait tous ensemble.'], ['no me gusta despertarme temprano.', 'je n’aime pas me réveiller tôt.'], ['¿paramos a comer algo?', 'on s’arrête manger un truc ?']] },

    { titre: 'jeux et vacances',
      lecon: { regle: '« giocare » devient « jugar », et le u se change en ue quand il est accentué : juego, juegas, juega, mais jugamos. pour un match, attention : « partita » devient « el partido ». et « onda » devient « ola », comme « hola » sans h.',
        ex: [['gioco a calcio', 'juego fútbol', 'je joue au foot'], ['la partita', 'el partido', 'le match'], ['vincere', 'ganar', 'gagner'], ['volevo', 'quería', 'je voulais']] },
      quiz: [
        ['« je joue au ping-pong » se dit…', 'juego ping-pong', 'gioco ping-pong', 'jugo ping-pong', 'un jugo est un jus. juego, je joue.'],
        ['« on a gagné le match » se dit…', 'ganamos el partido', 'vincimos la partida', 'guadagnamos el partido', 'ganar le match, et ganar de l’argent aussi.'],
        ['« je voulais jouer au foot » se dit…', 'quería jugar fútbol', 'volía jugar fútbol', 'quería giocar fútbol', 'querer, quería.'],
        ['« una ola » est…', 'une vague', 'un salut', 'une heure', 'hola avec h pour dire bonjour. les deux se prononcent pareil.'],
        ['« el verano » est…', 'l’été', 'le verre', 'le printemps', 'estate est italien.'],
      ],
      mots: [['jugar', 'jouer', 'giocare'], ['el partido', 'le match', 'partita'], ['ganar', 'gagner', 'vincere'], ['el verano', 'l’été', 'estate'], ['la ola', 'la vague', 'onda'], ['el cangrejo', 'le crabe', 'granchio'], ['el viento', 'le vent', 'vento'], ['el cómic', 'la bd', 'fumetto']],
      ecoute: ['en verano siempre íbamos al mar', 'quería jugar fútbol pero no podía', 'el agua estaba fría y había mucho viento'],
      dialogue: [['a', '¿practicabas algún deporte?', 'tu faisais du sport ?'], ['b', 'sí, jugaba ping-pong.', 'oui, je jouais au ping-pong.'], ['a', '¿y te gustaba?', 'et ça te plaisait ?'], ['b', 'sí, pero yo quería jugar fútbol.', 'oui, mais moi je voulais jouer au foot.'], ['a', '¿y eras bueno?', 'et tu étais bon ?'], ['b', 'te lo demuestro cuando quieras.', 'je te le prouve quand tu veux.']],
      parler: [['yo quería jugar fútbol.', 'moi, je voulais jouer au foot.'], ['siempre ganaba yo.', 'c’est toujours moi qui gagnais.'], ['el agua estaba helada.', 'l’eau était glacée.']] },
  ],

  encuentro: [
    { titre: 'faire connaissance',
      lecon: { regle: 'l’âge, la faim et le sommeil vont avec « tener », comme « avere » en italien. mais « ho » devient « tengo », pas « he ». « he » sert seulement à fabriquer un passé composé.',
        ex: [['mi chiamo…', 'me llamo…', 'je m’appelle…'], ['ho vent’anni', 'tengo veinte años', 'j’ai vingt ans'], ['ho fame', 'tengo hambre', 'j’ai faim'], ['di dove sei?', '¿de dónde eres?', 'tu viens d’où ?']] },
      quiz: [
        ['« j’ai trente ans » se dit…', 'tengo treinta años', 'he treinta años', 'soy treinta años', 'l’âge se dit avec tener.'],
        ['« tu t’appelles comment ? »', '¿cómo te llamas?', '¿come ti llamas?', '¿cómo ti chiamas?', 'cómo, te, llamas : trois petits changements depuis l’italien.'],
        ['« nombre » veut dire…', 'nom, prénom', 'nombre', 'numéro', 'faux ami avec le français. un nombre se dit un número.'],
        ['« ils travaillent ensemble » se dit…', 'trabajan juntos', 'lavoran juntos', 'trabajan insieme', 'lavorare et insieme restent en italie.'],
        ['à un groupe d’amis, on dit…', '¿de dónde son ustedes?', '¿de dónde sois vosotros?', '¿de dónde siete?', 'en amérique latine : ustedes, toujours.'],
      ],
      mots: [['el nombre', 'le nom, le prénom', 'nome'], ['trabajar', 'travailler', 'lavorare'], ['el niño', 'l’enfant (garçon)', 'bambino'], ['cansado', 'fatigué', 'stanco'], ['el juego', 'le jeu', 'gioco'], ['el equipo', 'l’équipe', 'squadra'], ['conocer', 'connaître, rencontrer', 'conoscere'], ['el silbato', 'le sifflet', 'fischietto']],
      ecoute: ['mucho gusto, ¿cómo te llamas?', 'los niños no están cansados', '¿tú también trabajas aquí?'],
      dialogue: [['a', 'hola, ¿tú también trabajas aquí?', 'salut, tu travailles aussi ici ?'], ['b', 'sí, es mi primer día.', 'oui, c’est mon premier jour.'], ['a', '¿y cómo te llamas?', 'et tu t’appelles comment ?'], ['b', 'adivina.', 'devine.'], ['a', 'no sé… ¿me das una pista?', 'je sais pas… tu me donnes un indice ?'], ['b', 'te la doy si me traes un café.', 'je te le donne si tu m’apportes un café.']],
      parler: [['mucho gusto, soy el nuevo.', 'enchanté, je suis le nouveau.'], ['¿de dónde eres?', 'tu viens d’où ?'], ['estoy cansado, pero feliz.', 'je suis fatigué, mais heureux.']] },

    { titre: 'les disquettes',
      lecon: { regle: '« mi piace » devient « me gusta ». au pluriel, « me gustan ». au venezuela, draguer se dit « echar los perros » : lancer les chiens. tout un programme.',
        ex: [['mi piace', 'me gusta', 'ça me plaît'], ['mi piacciono', 'me gustan', 'ils me plaisent'], ['mi piaci', 'me gustas', 'tu me plais'], ['guardare', 'mirar', 'regarder']] },
      quiz: [
        ['« tu me plais » se dit…', 'me gustas', 'te gusto', 'me gusta', 'te gusto veut dire « je te plais ». plus risqué.'],
        ['« j’aime tes yeux » se dit…', 'me gustan tus ojos', 'me gusta tus ojos', 'me piacen tus ojos', 'tus ojos est au pluriel : gustan.'],
        ['« guardar » veut dire…', 'garder, ranger', 'regarder', 'attendre', 'guardare (regarder) est italien. en espagnol, c’est mirar.'],
        ['« echar los perros » veut dire…', 'draguer', 'promener les chiens', 'chasser quelqu’un', 'expression très courante au venezuela.'],
        ['« chévere » veut dire…', 'super', 'chèvre', 'cher', 'le mot à placer partout.'],
      ],
      mots: [['la sonrisa', 'le sourire', 'sorriso'], ['lindo', 'joli, mignon', 'carino'], ['mirar', 'regarder', 'guardare'], ['el corazón', 'le cœur', 'cuore'], ['reír', 'rire', 'ridere'], ['el chiste', 'la blague', 'barzelletta'], ['atreverse', 'oser', 'osare'], ['chévere', 'super, cool', 'fico']],
      ecoute: ['me gusta tu sonrisa', 'tus chistes son malos, pero me gustan', 'no me mires así'],
      dialogue: [['a', '¿por qué me miras?', 'pourquoi tu me regardes ?'], ['b', 'porque me gusta tu sonrisa.', 'parce que j’aime ton sourire.'], ['a', '¿me estás echando los perros?', 'tu es en train de me draguer ?'], ['b', 'un poquito. ¿funciona?', 'un petit peu. ça marche ?'], ['a', 'todavía no.', 'pas encore.'], ['b', 'chévere, tengo más chistes.', 'super, j’ai d’autres blagues.']],
      parler: [['me gustas mucho.', 'tu me plais beaucoup.'], ['¿eres un mapa? porque me pierdo en tus ojos.', 'tu es une carte ? parce que je me perds dans tes yeux.'], ['me haces reír.', 'tu me fais rire.']] },

    { titre: 'on sort ?',
      lecon: { regle: 'le piège le plus célèbre : « salire » veut dire monter en italien, « salir » veut dire sortir en espagnol. pour monter, on dit « subir ». alors « ¿salimos? » n’a rien à voir avec un escalier.',
        ex: [['uscire', 'salir', 'sortir'], ['salire', 'subir', 'monter'], ['cercare', 'buscar', 'chercher'], ['aspettare', 'esperar', 'attendre, espérer']] },
      quiz: [
        ['« on sort ce soir ? »', '¿salimos esta noche?', '¿subimos esta noche?', '¿usamos esta noche?', 'salir = sortir.'],
        ['« monter l’escalier » se dit…', 'subir la escalera', 'salir la escalera', 'montar la escala', 'subir = monter. salire est italien.'],
        ['« te espero » veut dire…', 'je t’attends', 'je t’espionne', 'je te rejoins', 'esperar : attendre, et aussi espérer.'],
        ['« je te cherche à huit heures » (je passe te prendre)', 'te busco a las ocho', 'te cerco a las ocho', 'te cerco a las otto', 'buscar : chercher, et passer prendre quelqu’un.'],
        ['« demain » se dit…', 'mañana', 'domani', 'demás', 'mañana veut dire demain, et aussi le matin.'],
      ],
      mots: [['salir', 'sortir', 'uscire'], ['subir', 'monter', 'salire'], ['mañana', 'demain', 'domani'], ['la noche', 'la nuit, le soir', 'notte'], ['buscar', 'chercher', 'cercare'], ['esperar', 'attendre', 'aspettare'], ['el helado', 'la glace', 'gelato'], ['quedarse', 'rester', 'restare']],
      ecoute: ['¿salimos mañana por la noche?', 'te espero en la heladería', 'quédate un ratico más'],
      dialogue: [['a', '¿qué haces mañana por la noche?', 'tu fais quoi demain soir ?'], ['b', 'nada. ¿quieres salir?', 'rien. tu veux sortir ?'], ['a', 'depende. ¿a dónde?', 'ça dépend. où ?'], ['b', 'a comer un helado.', 'manger une glace.'], ['a', 'está bien. ¿a qué hora?', 'd’accord. à quelle heure ?'], ['b', 'te busco a las ocho.', 'je passe te prendre à huit heures.']],
      parler: [['¿quieres salir conmigo?', 'tu veux sortir avec moi ?'], ['te espero afuera.', 'je t’attends dehors.'], ['no quiero que se acabe la noche.', 'je ne veux pas que la soirée se termine.']] },

    { titre: 'te quiero',
      lecon: { regle: '« ti voglio bene » se dit « te quiero ». « te amo », c’est encore plus fort. et devant une personne, l’espagnol ajoute un petit « a » que ni l’italien ni le français ne connaissent.',
        ex: [['ti voglio bene', 'te quiero', 'je t’aime (fort)'], ['ti amo', 'te amo', 'je t’aime (à la vie)'], ['vedo maria', 'veo a maría', 'je vois maria'], ['mi manchi', 'te extraño', 'tu me manques']] },
      quiz: [
        ['« ti voglio bene » se dit…', 'te quiero', 'te quiero bien', 'te voy bien', 'querer suffit, sans « bien ».'],
        ['« j’aime ma famille » se dit…', 'quiero a mi familia', 'quiero mi familia', 'me quiero familia', 'des personnes : on met le a.'],
        ['« tu me manques » se dit…', 'te extraño', 'me mancas', 'me extrañas', 'attention : me extrañas veut dire « je te manque ».'],
        ['« ensemble » se dit…', 'juntos', 'insieme', 'ensiempre', 'juntos, et juntas entre femmes.'],
        ['laquelle est juste ?', 'veo a tu hermana', 'veo tu hermana', 'vedo tu hermana', 'le a devant une personne, toujours.'],
      ],
      mots: [['querer', 'vouloir, aimer', 'volere'], ['extrañar', 'manquer (te …)', 'mancare'], ['el beso', 'le baiser', 'bacio'], ['el abrazo', 'le câlin', 'abbraccio'], ['el novio', 'le copain (amoureux)', 'fidanzato'], ['juntos', 'ensemble', 'insieme'], ['siempre', 'toujours', 'sempre'], ['feliz', 'heureux', 'felice']],
      ecoute: ['te extraño mucho', 'quiero a mi familia', 'juntos somos más felices'],
      dialogue: [['a', '¿en qué piensas?', 'à quoi tu penses ?'], ['b', 'en ti.', 'à toi.'], ['a', 'qué cursi eres.', 'que tu es cucul.'], ['b', 'sí, pero te quiero.', 'oui, mais je t’aime.'], ['a', '¿siempre?', 'toujours ?'], ['b', 'siempre. dame un beso.', 'toujours. donne-moi un baiser.']],
      parler: [['te quiero más que ayer.', 'je t’aime plus qu’hier.'], ['te extraño cuando no estás.', 'tu me manques quand tu n’es pas là.'], ['quiero estar siempre contigo.', 'je veux être toujours avec toi.']] },
  ],

  panama: [
    { titre: 'on est arrivés',
      lecon: { regle: 'pour dire où on se trouve et comment on se sent, c’est « estar ». pour dire qui on est et d’où on vient, c’est « ser ». l’italien dit « sono stanco », l’espagnol dit « estoy cansado ».',
        ex: [['sono a panama', 'estoy en panamá', 'je suis au panama'], ['sono stanco', 'estoy cansado', 'je suis fatigué'], ['sono svizzero', 'soy suizo', 'je suis suisse'], ['a destra', 'a la derecha', 'à droite']] },
      quiz: [
        ['« nous sommes à l’hôtel » se dit…', 'estamos en el hotel', 'somos en el hotel', 'siamo en el hotel', 'un lieu : estar.'],
        ['« je suis suisse » se dit…', 'soy suizo', 'estoy suizo', 'soy svizo', 'l’origine : ser.'],
        ['« je suis perdu » se dit…', 'estoy perdido', 'soy perdido', 'sono perdido', 'un état du moment : estar.'],
        ['« à gauche » se dit…', 'a la izquierda', 'a la sinistra', 'a la sinistra mano', 'sinistra est italien. izquierda ne ressemble à rien, et c’est comme ça.'],
        ['« près d’ici » se dit…', 'cerca de aquí', 'vecino de aquí', 'vicino de aquí', 'un vecino, c’est un voisin.'],
      ],
      mots: [['la maleta', 'la valise', 'valigia'], ['el pasaje', 'le billet (de transport)', 'biglietto'], ['izquierda', 'gauche', 'sinistra'], ['derecha', 'droite', 'destra'], ['la calle', 'la rue', 'strada'], ['cerca', 'près', 'vicino'], ['lejos', 'loin', 'lontano'], ['la parada', 'l’arrêt de bus', 'fermata']],
      ecoute: ['¿dónde está la parada del bus?', 'el hotel está cerca, a la derecha', 'nuestra maleta no llegó'],
      dialogue: [['a', 'buenas, ¿a dónde van?', 'bonjour, vous allez où ?'], ['b', 'vamos al casco antiguo.', 'on va dans la vieille ville.'], ['a', '¿es su primera vez en panamá?', 'c’est votre première fois au panama ?'], ['b', 'sí, estamos de luna de miel.', 'oui, on est en lune de miel.'], ['a', '¡felicidades! ¿y de dónde son?', 'félicitations ! et vous venez d’où ?'], ['b', 'somos de suiza. ¿cuánto cuesta el viaje?', 'on vient de suisse. combien coûte la course ?']],
      parler: [['disculpe, estamos perdidos.', 'excusez-moi, on est perdus.'], ['¿está lejos de aquí?', 'c’est loin d’ici ?'], ['tenemos una reserva para dos.', 'on a une réservation pour deux.']] },

    { titre: 'au restaurant',
      lecon: { regle: 'c’est à table que l’italien fait le plus de dégâts. un « burro » est un âne, « caldo » est un bouillon, « aceite » est de l’huile. pour commander, « vorrei » devient « quisiera » ou, tout simple, « me da… ».',
        ex: [['burro', 'mantequilla', 'beurre'], ['aceto', 'vinagre', 'vinaigre'], ['caldo', 'caliente', 'chaud'], ['vorrei', 'quisiera', 'je voudrais']] },
      quiz: [
        ['tu veux du beurre. tu demandes…', 'mantequilla', 'burro', 'butiro', 'sinon on t’amène un âne.'],
        ['« aceite » veut dire…', 'huile', 'vinaigre', 'acide', 'aceto (vinaigre) est italien. ici : vinagre.'],
        ['un plat « caliente » est…', 'chaud', 'froid', 'pimenté', 'pimenté se dit picante. et caldo est un bouillon.'],
        ['« un vaso de agua » est…', 'un verre d’eau', 'un vase d’eau', 'une carafe d’eau', 'en italien, vaso est un vase. ici, tu peux boire.'],
        ['pour demander l’addition…', 'la cuenta, por favor', 'el conto, por favor', 'la adición, por favor', 'conto est italien.'],
      ],
      mots: [['la mantequilla', 'le beurre', 'burro'], ['el aceite', 'l’huile', 'olio'], ['el vinagre', 'le vinaigre', 'aceto'], ['caliente', 'chaud', 'caldo'], ['el camarón', 'la crevette', 'gamberetto'], ['la cuenta', 'l’addition', 'conto'], ['el pescado', 'le poisson (à manger)', 'pesce'], ['el vaso', 'le verre', 'bicchiere']],
      ecoute: ['quisiera el pescado con patacones', 'la sopa está muy caliente', '¿nos trae la cuenta, por favor?'],
      dialogue: [['a', 'buenas noches, ¿qué van a comer?', 'bonsoir, qu’est-ce que vous allez manger ?'], ['b', 'quisiera el pescado, por favor.', 'je voudrais le poisson, s’il vous plaît.'], ['a', '¿con arroz o con patacones?', 'avec du riz ou des bananes plantains frites ?'], ['b', 'con patacones. ¿es picante?', 'avec les plantains. c’est pimenté ?'], ['a', 'un poquito. ¿y para tomar?', 'un petit peu. et à boire ?'], ['b', 'dos jugos naturales, sin hielo.', 'deux jus frais, sans glaçons.']],
      parler: [['¿me trae un vaso de agua?', 'vous m’apportez un verre d’eau ?'], ['estaba riquísimo.', 'c’était délicieux.'], ['la cuenta, por favor.', 'l’addition, s’il vous plaît.']] },

    { titre: 'raconter sa journée',
      lecon: { regle: 'l’italien dit « ho mangiato », l’amérique latine préfère un seul mot : « comí ». pour aller, « sono andato » devient « fui ». et si tu gardes le passé composé, c’est toujours avec haber : « he ido », jamais « soy ido ».',
        ex: [['ho mangiato', 'comí', 'j’ai mangé'], ['sono andato', 'fui', 'je suis allé'], ['abbiamo visto', 'vimos', 'nous avons vu'], ['ci sono andato', 'fui', 'j’y suis allé']] },
      quiz: [
        ['« je suis allé à la plage » se dit…', 'fui a la playa', 'soy ido a la playa', 'soy andado a la playa', 'fui, un seul mot.'],
        ['« nous avons mangé » se dit…', 'comimos', 'habemos comido', 'abbiamos comido', 'comer : comí, comiste, comió, comimos, comieron.'],
        ['« j’y vais » se dit…', 'voy', 'ci voy', 'y voy', 'pas d’équivalent direct de ci ou y : on s’en passe, ou on dit voy para allá.'],
        ['« hier » se dit…', 'ayer', 'ieri', 'hoy', 'hoy veut dire aujourd’hui.'],
        ['« il a plu » se dit…', 'llovió', 'es llovido', 'ha piovuto', 'llover : llueve, llovió. la lluvia est la pluie.'],
      ],
      mots: [['ayer', 'hier', 'ieri'], ['la playa', 'la plage', 'spiaggia'], ['nadar', 'nager', 'nuotare'], ['la isla', 'l’île', 'isola'], ['el barco', 'le bateau', 'nave'], ['la lluvia', 'la pluie', 'pioggia'], ['la arena', 'le sable', 'sabbia'], ['olvidar', 'oublier', 'dimenticare']],
      ecoute: ['ayer fuimos a la playa en barco', 'nadé dos horas y me quemé', 'olvidé el protector solar'],
      dialogue: [['a', '¿qué hicieron ayer?', 'vous avez fait quoi hier ?'], ['b', 'fuimos a una isla en barco.', 'on est allés sur une île en bateau.'], ['a', 'qué chévere. ¿y les gustó?', 'trop bien. et ça vous a plu ?'], ['b', 'mucho. nadamos y comimos pescado.', 'beaucoup. on a nagé et mangé du poisson.'], ['a', '¿no les llovió?', 'il n’a pas plu ?'], ['b', 'sí, pero nos quedamos en el agua.', 'si, mais on est restés dans l’eau.']],
      parler: [['ayer comí demasiado.', 'hier, j’ai trop mangé.'], ['fuimos a la playa y vimos tortugas.', 'on est allés à la plage et on a vu des tortues.'], ['nunca voy a olvidar este viaje.', 'je n’oublierai jamais ce voyage.']] },
  ],
};

// chapitres ajoutés depuis tide (réglages.unidades = { étape: [{ id, titre, lecon, … }] }), à la suite de ceux du code. un chapitre incomplet est ignoré.
// ils ont un id : leur progression ne bouge pas si l'ordre change.
{
  const U = window.UNITES, base = Object.fromEntries(Object.entries(U).map(([k, v]) => [k, [...v]]));
  const ok = u => u && u.id && u.titre && u.lecon && Array.isArray(u.lecon.ex) && ['quiz', 'mots', 'ecoute', 'dialogue', 'parler'].every(k => Array.isArray(u[k]) && u[k].length);
  window.poserUnites = plus => window.ETAPES.forEach(({ id }) => {
    const l = [...(base[id] || []), ...(Array.isArray(plus?.[id]) ? plus[id].filter(ok) : [])];
    if (l.length) U[id] = l; else delete U[id];
  });
  window.cleUnite = (st, i) => U[st][i].id || st + i;
}
