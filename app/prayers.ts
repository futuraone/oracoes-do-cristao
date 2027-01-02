export const categories = [
  "Essenciais",
  "Nossa Senhora",
  "Espírito Santo e Anjos",
  "Santa Cruz",
] as const;

export type Category = (typeof categories)[number];

export type Prayer = {
  id: string;
  title: string;
  latinTitle?: string;
  /** A primeira é a principal; uma oração pode ter várias. */
  categories: [Category, ...Category[]];
  /** Palavras extras para a pesquisa. */
  keywords: string;
  /** Explicação curta, exibida antes do texto da oração. */
  comment?: string;
  portuguese: string;
  latin?: string;
};

export const prayers: Prayer[] = [
  {
    id: "sinal-da-cruz",
    title: "Sinal da Cruz",
    latinTitle: "Signum Crucis",
    categories: ["Essenciais", "Santa Cruz"],
    keywords: "início bênção trindade persignar",
    comment: "Reza-se traçando a cruz sobre si.",
    portuguese: `Em nome do Pai, e do Filho, e do Espírito Santo. Amém.`,
    latin: `In nomine Patris, et Filii, et Spiritus Sancti. Amen.`,
  },
  {
    id: "pelo-sinal-da-santa-cruz",
    title: "Pelo Sinal da Santa Cruz",
    latinTitle: "Per Signum Sanctae Crucis",
    categories: ["Essenciais", "Santa Cruz"],
    keywords: "proteção inimigos bênção trindade persignar",
    comment: "Reza-se traçando três pequenas cruzes, na testa, na boca e no peito, seguidas do Sinal da Cruz.",
    portuguese: `Pelo sinal da santa cruz, livrai-nos, Deus, nosso Senhor, dos nossos inimigos.

Em nome do Pai, e do Filho, e do Espírito Santo. Amém.`,
    latin: `Per signum sanctae crucis de inimicis nostris libera nos, Deus noster.

In nomine Patris, et Filii, et Spiritus Sancti. Amen.`,
  },
  {
    id: "pai-nosso",
    title: "Pai Nosso",
    latinTitle: "Pater Noster",
    categories: ["Essenciais"],
    keywords: "oração do senhor jesus terço",
    comment: "A oração que o próprio Jesus ensinou aos discípulos (Mateus 6,9-13).",
    portuguese: `Pai nosso que estais nos céus,
santificado seja o vosso nome;
venha a nós o vosso reino;
seja feita a vossa vontade,
assim na terra como no céu.

O pão nosso de cada dia nos dai hoje;
perdoai-nos as nossas ofensas,
assim como nós perdoamos a quem nos tem ofendido;
e não nos deixeis cair em tentação,
mas livrai-nos do mal. Amém.`,
    latin: `Pater noster, qui es in caelis,
sanctificetur nomen tuum;
adveniat regnum tuum;
fiat voluntas tua,
sicut in caelo et in terra.

Panem nostrum quotidianum da nobis hodie;
et dimitte nobis debita nostra,
sicut et nos dimittimus debitoribus nostris;
et ne nos inducas in tentationem,
sed libera nos a malo. Amen.`,
  },
  {
    id: "ave-maria",
    title: "Ave Maria",
    latinTitle: "Ave Maria",
    categories: ["Essenciais", "Nossa Senhora"],
    keywords: "maria mãe terço rosário",
    comment: "Une a saudação do Anjo e a de Isabel a um pedido de intercessão.",
    portuguese: `Ave Maria, cheia de graça,
o Senhor é convosco;
bendita sois vós entre as mulheres,
e bendito é o fruto do vosso ventre, Jesus.

Santa Maria, Mãe de Deus,
rogai por nós, pecadores,
agora e na hora da nossa morte. Amém.`,
    latin: `Ave Maria, gratia plena,
Dominus tecum;
benedicta tu in mulieribus,
et benedictus fructus ventris tui, Iesus.

Sancta Maria, Mater Dei,
ora pro nobis peccatoribus,
nunc et in hora mortis nostrae. Amen.`,
  },
  {
    id: "gloria",
    title: "Glória ao Pai",
    latinTitle: "Gloria Patri",
    categories: ["Essenciais"],
    keywords: "doxologia trindade terço",
    comment: "Breve louvor à Santíssima Trindade, rezado ao fim de cada dezena do terço.",
    portuguese: `Glória ao Pai, e ao Filho, e ao Espírito Santo.
Como era no princípio, agora e sempre. Amém.`,
    latin: `Gloria Patri, et Filio, et Spiritui Sancto.
Sicut erat in principio, et nunc, et semper,
et in saecula saeculorum. Amen.`,
  },
  {
    id: "credo",
    title: "Credo (Símbolo dos Apóstolos)",
    latinTitle: "Symbolum Apostolorum",
    categories: ["Essenciais"],
    keywords: "creio fé profissão terço",
    comment: "Profissão de fé, rezada no início do terço.",
    portuguese: `Creio em Deus Pai todo-poderoso,
criador do céu e da terra;
e em Jesus Cristo, seu único Filho, nosso Senhor,
que foi concebido pelo poder do Espírito Santo;
nasceu da Virgem Maria;
padeceu sob Pôncio Pilatos,
foi crucificado, morto e sepultado;
desceu à mansão dos mortos;
ressuscitou ao terceiro dia;
subiu aos céus,
está sentado à direita de Deus Pai todo-poderoso,
donde há de vir a julgar os vivos e os mortos.

Creio no Espírito Santo,
na santa Igreja Católica,
na comunhão dos santos,
na remissão dos pecados,
na ressurreição da carne,
na vida eterna. Amém.`,
    latin: `Credo in Deum Patrem omnipotentem,
Creatorem caeli et terrae.
Et in Iesum Christum, Filium eius unicum, Dominum nostrum,
qui conceptus est de Spiritu Sancto,
natus ex Maria Virgine,
passus sub Pontio Pilato,
crucifixus, mortuus, et sepultus;
descendit ad inferos;
tertia die resurrexit a mortuis;
ascendit ad caelos,
sedet ad dexteram Dei Patris omnipotentis;
inde venturus est iudicare vivos et mortuos.

Credo in Spiritum Sanctum,
sanctam Ecclesiam catholicam,
sanctorum communionem,
remissionem peccatorum,
carnis resurrectionem,
vitam aeternam. Amen.`,
  },
  {
    id: "salve-rainha",
    title: "Salve Rainha",
    latinTitle: "Salve Regina",
    categories: ["Nossa Senhora"],
    keywords: "maria misericórdia terço rosário",
    comment: "Antífona mariana, rezada tradicionalmente ao final do terço.",
    portuguese: `Salve, Rainha, Mãe de misericórdia,
vida, doçura e esperança nossa, salve!
A vós bradamos, os degredados filhos de Eva;
a vós suspiramos, gemendo e chorando
neste vale de lágrimas.
Eia, pois, advogada nossa,
esses vossos olhos misericordiosos a nós volvei;
e depois deste desterro,
mostrai-nos Jesus, bendito fruto do vosso ventre,
ó clemente, ó piedosa, ó doce sempre Virgem Maria.

V. Rogai por nós, santa Mãe de Deus.
R. Para que sejamos dignos das promessas de Cristo. Amém.`,
    latin: `Salve, Regina, Mater misericordiae,
vita, dulcedo et spes nostra, salve.
Ad te clamamus, exsules filii Hevae,
ad te suspiramus, gementes et flentes
in hac lacrimarum valle.
Eia, ergo, advocata nostra,
illos tuos misericordes oculos ad nos converte;
et Iesum, benedictum fructum ventris tui,
nobis post hoc exsilium ostende.
O clemens, o pia, o dulcis Virgo Maria.

V. Ora pro nobis, sancta Dei Genetrix.
R. Ut digni efficiamur promissionibus Christi. Amen.`,
  },
  {
    id: "lembrai-vos",
    title: "Lembrai-vos",
    latinTitle: "Memorare",
    categories: ["Nossa Senhora"],
    keywords: "são bernardo maria socorro intercessão aflição",
    comment: "Oração de confiança na intercessão de Maria, muito difundida a partir de São Bernardo.",
    portuguese: `Lembrai-vos, ó piíssima Virgem Maria,
que nunca se ouviu dizer
que algum daqueles que têm recorrido à vossa proteção,
implorado a vossa assistência
e reclamado o vosso socorro,
fosse por vós desamparado.
Animado eu, pois, com igual confiança,
a vós, ó Virgem entre todas singular,
como a Mãe recorro,
de vós me valho
e, gemendo sob o peso dos meus pecados,
me prostro aos vossos pés.
Não desprezeis as minhas súplicas,
ó Mãe do Filho de Deus humanado,
mas dignai-vos de as ouvir propícia
e de me alcançar o que vos rogo. Amém.`,
    latin: `Memorare, o piissima Virgo Maria,
non esse auditum a saeculo,
quemquam ad tua currentem praesidia,
tua implorantem auxilia,
tua petentem suffragia,
esse derelictum.
Ego tali animatus confidentia,
ad te, Virgo Virginum, Mater, curro,
ad te venio,
coram te gemens peccator assisto.
Noli, Mater Verbi,
verba mea despicere,
sed audi propitia et exaudi. Amen.`,
  },
  {
    id: "angelus",
    title: "O Anjo do Senhor (Ângelus)",
    latinTitle: "Angelus Domini",
    categories: ["Nossa Senhora", "Essenciais"],
    keywords: "meio-dia encarnação anunciação",
    comment: "Reza-se tradicionalmente às 6h, ao meio-dia e às 18h. No Tempo Pascal, é substituída pelo Rainha do Céu.",
    portuguese: `V. O Anjo do Senhor anunciou a Maria.
R. E ela concebeu do Espírito Santo.
Ave Maria…

V. Eis aqui a serva do Senhor.
R. Faça-se em mim segundo a vossa palavra.
Ave Maria…

V. E o Verbo se fez carne.
R. E habitou entre nós.
Ave Maria…

V. Rogai por nós, santa Mãe de Deus.
R. Para que sejamos dignos das promessas de Cristo.

V. Oremos: Infundi, Senhor, como vos pedimos, a vossa graça em nossas almas, para que nós, que conhecemos pela anunciação do Anjo a encarnação de Jesus Cristo, vosso Filho, cheguemos por sua paixão e cruz à glória da ressurreição. Pelo mesmo Cristo, nosso Senhor.
R. Amém.`,
    latin: `V. Angelus Domini nuntiavit Mariae.
R. Et concepit de Spiritu Sancto.
Ave Maria…

V. Ecce ancilla Domini.
R. Fiat mihi secundum verbum tuum.
Ave Maria…

V. Et Verbum caro factum est.
R. Et habitavit in nobis.
Ave Maria…

V. Ora pro nobis, sancta Dei Genetrix.
R. Ut digni efficiamur promissionibus Christi.

V. Oremus: Gratiam tuam, quaesumus, Domine, mentibus nostris infunde; ut qui, Angelo nuntiante, Christi Filii tui incarnationem cognovimus, per passionem eius et crucem ad resurrectionis gloriam perducamur. Per eundem Christum Dominum nostrum.
R. Amen.`,
  },
  {
    id: "vinde-espirito-santo",
    title: "Vinde, Espírito Santo",
    latinTitle: "Veni, Sancte Spiritus",
    categories: ["Espírito Santo e Anjos"],
    keywords: "sabedoria estudo discernimento luz",
    comment: "Para pedir luz antes de estudar, decidir ou iniciar um trabalho.",
    portuguese: `Vinde, Espírito Santo,
enchei os corações dos vossos fiéis
e acendei neles o fogo do vosso amor.

V. Enviai o vosso Espírito e tudo será criado.
R. E renovareis a face da terra.

V. Oremos: Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos da sua consolação. Por Cristo, nosso Senhor.
R. Amém.`,
    latin: `Veni, Sancte Spiritus,
reple tuorum corda fidelium,
et tui amoris in eis ignem accende.

V. Emitte Spiritum tuum et creabuntur.
R. Et renovabis faciem terrae.

V. Oremus: Deus, qui corda fidelium Sancti Spiritus illustratione docuisti, da nobis in eodem Spiritu recta sapere, et de eius semper consolatione gaudere. Per Christum Dominum nostrum.
R. Amen.`,
  },
  {
    id: "santo-anjo",
    title: "Santo Anjo do Senhor",
    latinTitle: "Angele Dei",
    categories: ["Espírito Santo e Anjos", "Essenciais"],
    keywords: "anjo da guarda proteção criança dormir",
    comment: "Oração ao Anjo da Guarda, muito ensinada às crianças.",
    portuguese: `Santo Anjo do Senhor,
meu zeloso guardador,
se a ti me confiou a piedade divina,
sempre me rege, me guarda,
me governa e me ilumina. Amém.`,
    latin: `Angele Dei,
qui custos es mei,
me tibi commissum pietate superna,
illumina, custodi,
rege et guberna. Amen.`,
  },
  {
    id: "sao-miguel",
    title: "Oração a São Miguel Arcanjo",
    latinTitle: "Sancte Michaël Archangele",
    categories: ["Espírito Santo e Anjos"],
    keywords: "proteção combate mal defesa",
    comment: "Composta pelo Papa Leão XIII para pedir proteção contra o mal.",
    portuguese: `São Miguel Arcanjo, defendei-nos no combate,
sede o nosso refúgio contra as maldades
e ciladas do demônio.
Ordene-lhe Deus, instantemente o pedimos,
e vós, príncipe da milícia celeste,
pela virtude divina,
precipitai no inferno a Satanás
e aos outros espíritos malignos
que andam pelo mundo para perder as almas. Amém.`,
    latin: `Sancte Michaël Archangele, defende nos in proelio,
contra nequitiam et insidias diaboli
esto praesidium.
Imperet illi Deus, supplices deprecamur:
tuque, Princeps militiae caelestis,
Satanam aliosque spiritus malignos,
qui ad perditionem animarum pervagantur in mundo,
divina virtute in infernum detrude. Amen.`,
  },
  {
    id: "ato-de-contricao",
    title: "Ato de Contrição",
    latinTitle: "Actus Contritionis",
    categories: ["Essenciais"],
    keywords: "confissão perdão pecado arrependimento noite",
    comment: "Para o exame de consciência à noite e para a Confissão.",
    portuguese: `Meu Deus, eu me arrependo, de todo o coração,
de vos ter ofendido,
porque sois tão bom e amável.
Prometo, com a vossa graça,
esforçar-me para ser bom.
Meu Jesus, misericórdia!`,
    latin: `Deus meus, ex toto corde paenitet me
omnium meorum peccatorum,
eaque detestor, quia peccando,
non solum poenas a Te iuste statutas promeritus sum,
sed praesertim quia offendi Te,
summum bonum, ac dignum qui super omnia diligaris.
Ideo firmiter propono, adiuvante gratia Tua,
de cetero me non peccaturum
peccandique occasiones proximas fugiturum. Amen.`,
  },
  {
    id: "alma-de-cristo",
    title: "Alma de Cristo",
    latinTitle: "Anima Christi",
    categories: ["Essenciais"],
    keywords: "comunhão eucaristia missa santo inácio",
    comment: "Muito rezada como ação de graças depois da Comunhão.",
    portuguese: `Alma de Cristo, santificai-me.
Corpo de Cristo, <i>salvai-me</i>.
Sangue de Cristo, inebriai-me.
Água do lado de Cristo, lavai-me.
Paixão de Cristo, confortai-me.
Ó bom Jesus, ouvi-me.
Dentro de vossas chagas, escondei-me.
Não permitais que me separe de vós.
Do espírito maligno, defendei-me.
Na hora da minha morte, chamai-me
e mandai-me ir para vós,
para que com os vossos santos vos louve,
por todos os séculos dos séculos. Amém.`,
    latin: `Anima Christi, sanctifica me.
Corpus Christi, salva me.
Sanguis Christi, inebria me.
Aqua lateris Christi, lava me.
Passio Christi, conforta me.
O bone Iesu, exaudi me.
Intra tua vulnera absconde me.
Ne permittas me separari a te.
Ab hoste maligno defende me.
In hora mortis meae voca me.
Et iube me venire ad te,
ut cum Sanctis tuis laudem te
in saecula saeculorum. Amen.`,
  },
  {
    id: "antes-das-refeicoes",
    title: "Antes das Refeições",
    latinTitle: "Benedictio Mensae",
    categories: ["Essenciais"],
    keywords: "comida mesa alimento almoço jantar bênção",
    comment: "Para abençoar os alimentos antes de comer.",
    portuguese: `Abençoai-nos, Senhor,
a nós e a estes dons
que da vossa liberalidade vamos receber.
Por Cristo, nosso Senhor. Amém.`,
    latin: `Benedic, Domine,
nos et haec tua dona
quae de tua largitate sumus sumpturi.
Per Christum Dominum nostrum. Amen.`,
  },
  {
    id: "sao-francisco",
    title: "Oração de São Francisco",
    categories: ["Essenciais"],
    keywords: "paz instrumento amor perdão",
    comment: "Atribuída a São Francisco de Assis, mas surgida no início do século XX.",
    portuguese: `Senhor, fazei-me instrumento de vossa paz.
Onde houver ódio, que eu leve o amor;
onde houver ofensa, que eu leve o perdão;
onde houver discórdia, que eu leve a união;
onde houver dúvida, que eu leve a fé;
onde houver erro, que eu leve a verdade;
onde houver desespero, que eu leve a esperança;
onde houver tristeza, que eu leve a alegria;
onde houver trevas, que eu leve a luz.

Ó Mestre, fazei que eu procure mais
consolar que ser consolado;
compreender que ser compreendido;
amar que ser amado.
Pois é dando que se recebe,
é perdoando que se é perdoado,
e é morrendo que se vive para a vida eterna. Amém.`,
  },
];
