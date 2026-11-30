export const presentationModel = [
  ["Hello, my name is [your name]. I am [your age] years old.", "Je-LÓU, mai NÉIM iz [tu nombre]. Ai am [tu edad] yírz ÓULD.", "Hola, me llamo [tu nombre]. Tengo [tu edad] años."],
  ["I live in [your city], and I am a software development student.", "Ai LIV in [tu ciudad], and ai am a SÓFT-uer di-VÉ-lop-ment STÚ-dent.", "Vivo en [tu ciudad] y estudio Desarrollo de Software."],
  ["In the morning, I wake up, make mate, turn on my computer, and check my emails and messages.", "In dha MÓR-ning, ai UÉIK ap, MÉIK mate, TERN on mai kom-PIÚ-ter, and CHEK mai Í-meilz and MÉ-si-yiz.", "A la mañana, me despierto, preparo mate, prendo la computadora y reviso mis correos y mensajes."],
  ["At noon, I have lunch, take a short break, and study for a bit.", "At NÚN, ai JAV LANCH, TÉIK a SHORT BRÉIK, and STÁ-di for a BIT.", "Al mediodía, almuerzo, hago una pausa corta y estudio un rato."],
  ["At night, I practice coding, relax, and go to sleep.", "At NÁIT, ai PRÁK-tis KÓU-ding, ri-LÁKS, and GÓU tu SLÍP.", "A la noche, practico programación, me relajo y me voy a dormir."],
];

export const presentationAudio = presentationModel.slice(2).map(([phrase], index) => [
  phrase,
  "media/voice/1-phrase-" + (index + 3) + ".mp3",
]);
