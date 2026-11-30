const numbers = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function englishNumber(number) {
  if (number < numbers.length) return numbers[number];
  const remainder = number % 10;
  return tens[Math.floor(number / 10)] + (remainder ? " " + numbers[remainder] : "");
}

export function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/\b\d{1,2}\b/g, (number) => englishNumber(Number(number)))
    .replace(/\ba[. ]i\b/g, "ai")
    .replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}

export function hasPhrase(text, phrase) {
  return (" " + text + " ").includes(" " + normalize(phrase) + " ");
}

export function missingTopics(text, topics) {
  return topics.filter(([, phrases, count = 1]) => phrases.filter((phrase) => hasPhrase(text, phrase)).length < count)
    .map(([name]) => name);
}

const sounds = {
  AA: "a", AE: "a", AH: "a", AO: "o", AW: "au", AY: "ai", B: "b", CH: "ch", D: "d", DH: "dh",
  EH: "e", ER: "er", EY: "ei", F: "f", G: "g", HH: "j", IH: "i", IY: "i", JH: "dy", K: "k",
  L: "l", M: "m", N: "n", NG: "ng", OW: "ou", OY: "oi", P: "p", R: "r", S: "s", SH: "sh",
  T: "t", TH: "th", UH: "u", UW: "u", V: "v", W: "u", Y: "y", Z: "z", ZH: "zh",
};
const accents = { A: "Á", E: "É", I: "Í", O: "Ó", U: "Ú" };
const exceptions = { ai: "ÉI ÁI", git: "GUIT", hello: "je-LÓU", hi: "jai", "i'm": "aim", name: "néim" };
const glosses = {
  hello: "hola", hi: "hola", hey: "hola", and: "y", i: "yo", "i'm": "soy / estoy", am: "soy / estoy",
  my: "mi", name: "nombre", is: "es / está", have: "tengo", years: "años", old: "de edad",
  live: "vivo", in: "en", at: "en / a", from: "de", come: "vengo", a: "un / una", the: "el / la",
  student: "estudiante", study: "estudio", software: "software", development: "desarrollo",
  morning: "mañana", night: "noche", work: "trabajo", wake: "despierto", up: "arriba", computer: "computadora",
  desk: "escritorio", writing: "escribiendo", code: "código", laptop: "notebook", explaining: "explicando",
  architecture: "arquitectura", whiteboard: "pizarra", reviewing: "revisando", colleague: "colega",
  developer: "desarrollador/a", her: "su (de ella)", his: "su (de él)", she: "ella", he: "él",
  problem: "problema", server: "servidor", data: "datos", check: "reviso", emails: "correos", messages: "mensajes",
};
let dictionaryRequest;

function readDictionary() {
  if (!dictionaryRequest) {
    dictionaryRequest = fetch(new URL("./media/cmudict.dict", import.meta.url))
      .then((response) => {
        if (!response.ok) throw new Error("Dictionary unavailable");
        return response.text();
      })
      .then((source) => {
        const dictionary = new Map();
        for (const line of source.split("\n")) {
          const [word, ...phones] = line.trim().split(/ +/);
          const comment = phones.indexOf("#");
          if (word && !word.includes("(")) dictionary.set(word, comment < 0 ? phones : phones.slice(0, comment));
        }
        return dictionary;
      })
      .catch((error) => {
        dictionaryRequest = undefined;
        throw error;
      });
  }
  return dictionaryRequest;
}

function wordKey(word) {
  return word.toLowerCase().replace(/[’‘]/g, "'");
}

export function speechWords(text) {
  return text.match(/\p{L}[\p{L}\p{M}]*(?:['’][\p{L}\p{M}]+)*|\d+/gu) || [];
}

export function wordMeaning(word, names) {
  const key = wordKey(word);
  if (names.has(key) || /^\d+$/.test(key)) return word;
  return Object.hasOwn(glosses, key) ? glosses[key] : "—";
}

export async function respellWords(words) {
  const dictionary = await readDictionary().catch(() => new Map());
  function spell(word) {
    const key = wordKey(word);
    if (Object.hasOwn(exceptions, key)) return exceptions[key];
    if (/^\d{1,2}$/.test(key)) return englishNumber(Number(key)).split(" ").map(spell).join(" ");
    const phones = dictionary.get(key) || dictionary.get(normalize(key));
    if (!phones) return "—";
    const vowelCount = phones.filter((phone) => /\d$/.test(phone)).length;
    return phones.map((phone) => {
      const phoneme = sounds[phone.replace(/\d$/, "")] || "";
      const primaryStress = vowelCount > 1 && phone.endsWith("1");
      return primaryStress ? phoneme.toUpperCase().replace(/[AEIOU]/, (vowel) => accents[vowel]) : phoneme;
    }).join("");
  }
  return words.map(spell);
}

export function coachIntroduction(text) {
  const names = new Set();
  const greeting = text.match(/^\s*(hello|hi|hey)\b/i);
  const spanish = greeting ? ["Hola"] : [];
  const english = greeting ? ["Hello"] : [];
  const remainder = greeting ? text.slice(greeting[0].length).replace(/^[\s,]+(?:and\s+)?/i, "") : text;
  const clauses = remainder.split(/[,;.!?]+|\s+(?:and\s+)?(?=i(?:['’]m\b|\s+(?:am|live|come|have|study)\b)|my name is\b)/i)
    .map((clause) => clause.trim()).filter(Boolean);
  for (const clause of clauses) {
    const age = clause.match(/^(?:i am|i['’]m|i have)\s+([\w -]+?)\s+years(?: old)?$/i);
    const place = clause.match(/^i (live in|come from)\s+([\p{L}\p{M}][\p{L}\p{M} '\u2019-]*)$/iu);
    const studies = /^(?:(?:i am|i['’]m) a software development student|i study software development)$/i.test(clause);
    const name = clause.match(/^(my name is|i am|i['’]m)\s+([\p{L}\p{M}][\p{L}\p{M}'\u2019-]*(?:\s+[\p{L}\p{M}'\u2019-]+){0,3})$/iu);
    if (age) {
      const value = normalize(age[1]);
      const number = Array.from({ length: 100 }, (_, index) => englishNumber(index)).indexOf(value);
      if (number < 0) return { names };
      spanish.push("Tengo " + number + " años");
      english.push("I'm " + number + " years old");
    } else if (place) {
      spanish.push((place[1].toLowerCase() === "live in" ? "Vivo en " : "Soy de ") + place[2]);
      english.push(clause);
      speechWords(place[2]).forEach((word) => names.add(wordKey(word)));
    } else if (studies) {
      spanish.push("Estudio Desarrollo de Software");
      english.push("I study software development");
    } else if (name && (name[1].toLowerCase() === "my name is" || /^\p{Lu}/u.test(name[2]))) {
      spanish.push((name[1].toLowerCase() === "my name is" ? "Me llamo " : "Soy ") + name[2]);
      english.push((name[1].toLowerCase() === "my name is" ? "My name is " : "I'm ") + name[2]);
      speechWords(name[2]).forEach((word) => names.add(wordKey(word)));
    } else {
      return { names };
    }
  }
  if (!spanish.length) return { names };
  const written = english.length > 1 && greeting ? english[0] + ", " + english.slice(1).join(". ") : english.join(". ");
  const translated = spanish.length > 1 && greeting ? spanish[0] + ", " + spanish[1].replace(/^./, (letter) => letter.toLowerCase()) + (spanish.length > 2 ? ". " + spanish.slice(2).join(". ") : "") : spanish.join(". ");
  return { names, spanish: translated + ".", suggestion: written + "." };
}
