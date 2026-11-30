import { presentationModel } from "./presentation.js";

export const lessons = [
  {
    title: "Presentación personal", focus: "Present simple · Rutina diaria", icon: "user",
    question: ["Can you introduce yourself?", "Kan iu in-tro-DÚS ior-SÉLF?", "¿Podés presentarte?"],
    model: presentationModel,
    targets: [
      ["introduce", "in-tro-DÚS", "presentar", "Marcá la última sílaba y terminá con una ese suave."],
      ["development", "di-VÉ-lop-ment", "desarrollo", "Dale más fuerza a «VÉ» y decí las sílabas siguientes con menos intensidad."],
      ["emails", "Í-meilz", "correos electrónicos", "Empezá con una i larga y hacé vibrar la ese del final."],
    ],
    topics: [
      ["nombre", ["my name is", "i am", "i m"]], ["edad", ["years old"]], ["ciudad", ["live in", "come from"]], ["estudios", ["student", "study software", "study programming"]], ["rutina", ["wake up", "computer", "emails", "messages", "morning"], 2],
    ],
  },
  {
    title: "Estación de trabajo", focus: "There is / There are · Preposiciones", icon: "monitor",
    question: ["Can you describe Picture A (Workstation)?", "Kan iu di-SCRÁIB PÍK-cher ÉI (UÉRK-stéi-shon)?", "¿Podés describir la imagen A (estación de trabajo)?"],
    picture: ["media/workstation.jpeg", "Imagen A · Estación de trabajo"],
    model: [
      ["There is a monitor on the desk and a laptop next to it.", "Dher iz a MÓ-ni-ter on dha DESK and a LÁP-top NEKST tu it.", "Hay un monitor sobre el escritorio y una notebook al lado."],
      ["There is a keyboard in front of the monitor and a mouse beside the keyboard.", "Dher iz a KÍ-bord in FRONT av dha MÓ-ni-ter and a MÁUS bi-SÁID dha KÍ-bord.", "Hay un teclado delante del monitor y un mouse al lado del teclado."],
      ["There are a printer and a router on the right side of the desk, and there is a chair in front of it.", "Dher ar a PRÍN-ter and a RÁU-ter on dha RÁIT SÁID av dha DESK, and dher iz a CHER in FRONT av it.", "Hay una impresora y un router a la derecha del escritorio, y hay una silla enfrente."],
    ],
    targets: [
      ["there", "DHER", "hay (en there is / are)", "Apoyá suavemente la lengua entre los dientes y hacé vibrar la voz en «dh»."],
      ["keyboard", "KÍ-bord", "teclado", "Alargá la i de la primera sílaba y cerrá con una d suave."],
      ["mouse", "MÁUS", "mouse", "Uní la a y la u en una sola sílaba y terminá con s."],
    ],
    topics: [["dispositivos", ["monitor", "laptop", "keyboard", "mouse", "printer", "router"], 3], ["ubicaciones", ["next to", "in front of", "beside", "on the desk", "right side", "behind", "under"], 2], ["there is / there are", ["there is", "there are"]]],
  },
  {
    title: "El rol del desarrollador", focus: "Present simple · Frecuencia", icon: "code",
    question: ["What does a software developer do?", "UAT daz a SÓFT-uer di-VÉ-lo-per dú?", "¿Qué hace un desarrollador de software?"],
    model: [
      ["A software developer usually writes code, fixes bugs, and tests apps.", "A SÓFT-uer di-VÉ-lo-per IÚ-zhu-a-li RÁITS KÓUD, FÍK-siz BAGZ, and TESTS APS.", "Un desarrollador de software normalmente escribe código, arregla errores y prueba aplicaciones."],
      ["Developers often use a code editor, push changes with Git, and debug in the browser.", "Di-VÉ-lo-perz Ó-fen iúz a KÓUD É-di-ter, PUSH CHÉIN-yiz uidh GUIT, and di-BÁG in dha BRÁU-zer.", "Los desarrolladores suelen usar un editor de código, subir cambios con Git y depurar en el navegador."],
    ],
    targets: [
      ["writes", "RÁITS", "escribe", "Empezá con el sonido de r. La w es muda."],
      ["bugs", "BAGZ", "errores", "Usá una vocal abierta y corta. Cerrá la palabra con una ese sonora."],
      ["debug", "di-BÁG", "depurar", "Marcá la última sílaba y mantené corta la vocal."],
    ],
    topics: [["tareas", ["code", "fixes", "bugs", "tests", "debug", "debugs"], 2], ["herramientas", ["code editor", "git", "browser"], 2], ["frecuencia", ["usually", "often", "always", "sometimes", "regularly", "every day"]]],
  },
  {
    title: "Un problema técnico", focus: "Past simple · Verbos regulares e irregulares", icon: "tools",
    question: ["Describe a technical problem you had. How did you solve it?", "Di-SCRÁIB a TÉK-ni-kal PRÓ-blem iu jad. JÁU did iu SALV it?", "Describí un problema técnico que tuviste. ¿Cómo lo resolviste?"],
    model: [
      ["Last week, my local server crashed, and I lost my database connection.", "Last UÍK, mai LÓU-kal SÉR-ver CRASHT, and ai LOST mai DÉI-ta-beis ko-NÉK-shon.", "La semana pasada, mi servidor local se cayó y perdí la conexión con la base de datos."],
      ["First, I checked the logs and found that the port was wrong.", "FERST, ai CHEKT dha LOGZ and FÁUND dhat dha PORT uaz RONG.", "Primero, revisé los registros y descubrí que el puerto era incorrecto."],
      ["Then, I changed the configuration, restarted the service, and solved the problem.", "Dhen, ai CHÉINYD dha kon-fi-gu-RÉI-shon, ri-STÁR-tid dha SÉR-vis, and SALVD dha PRÓ-blem.", "Después, cambié la configuración, reinicié el servicio y resolví el problema."],
    ],
    targets: [
      ["crashed", "CRASHT", "se cayó", "La terminación -ed suena como una t breve, en la misma sílaba."],
      ["found", "FÁUND", "encontré", "Uní a y u sin separar la palabra en dos sílabas."],
      ["restarted", "ri-STÁR-tid", "reinicié", "La terminación -ed forma una sílaba adicional después de la t."],
    ],
    topics: [["problema", ["crashed", "lost", "error", "bug", "failed", "issue", "stopped", "broken", "wrong"]], ["diagnóstico", ["checked", "found", "tested", "looked", "noticed", "identified", "investigated"]], ["solución", ["changed", "restarted", "fixed", "solved", "replaced", "updated", "reconnected", "corrected"]]],
  },
  {
    title: "El equipo en acción", focus: "Present continuous · Acciones en progreso", icon: "team",
    question: ["What are the people doing in Picture B (Dev Team)?", "UAT ar dha PÍ-pol DÚ-ing in PÍK-cher BÍ (DEV TÍM)?", "¿Qué están haciendo las personas en la imagen B (equipo de desarrollo)?"],
    picture: ["media/dev-team.jpeg", "Imagen B · Equipo de desarrollo"],
    turns: [
      {
        title: "Desarrolladora",
        question: ["What is the developer doing?", "UAT iz dha di-VÉ-lo-per DÚ-ing?", "¿Qué está haciendo la desarrolladora?"],
        model: [["She is writing code at her desk.", "Shí iz RÁI-ting KÓUD at jer DESK.", "Ella está escribiendo código en su escritorio."]],
        targets: [["writing", "RÁI-ting", "escribiendo", "La w es muda. En «-ing» llevá la lengua hacia atrás sin añadir una g fuerte."]],
        topics: [["la acción de escribir código", ["writing code", "coding", "typing code"]], ["el lugar donde trabaja", ["desk", "workstation"]]],
      },
      {
        title: "Líder del equipo",
        question: ["What is the team leader doing?", "UAT iz dha TÍM LÍ-der DÚ-ing?", "¿Qué está haciendo el líder del equipo?"],
        model: [["He is explaining the architecture on the whiteboard.", "Jí iz eks-PLÉI-ning dhi ÁR-ki-tek-cher on dha UÁIT-bord.", "Él está explicando la arquitectura en la pizarra."]],
        targets: [["architecture", "ÁR-ki-tek-cher", "arquitectura", "Marcá la primera sílaba. El primer «ch» se dice como k."]],
        topics: [["qué está explicando", ["architecture", "design", "system design"]], ["dónde lo está explicando", ["whiteboard", "white board", "board"]]],
      },
      {
        title: "Colega",
        question: ["What is the colleague doing?", "UAT iz dha KÓ-lig DÚ-ing?", "¿Qué está haciendo el colega?"],
        model: [["He is reviewing the pull request on his laptop.", "Jí iz ri-VIÚ-ing dha PUL ri-KUÉST on jiz LÁP-top.", "Él está revisando la solicitud de cambios en su notebook."]],
        targets: [["reviewing", "ri-VIÚ-ing", "revisando", "Marcá «VIÚ» y juntá el labio inferior con los dientes de arriba para la v."]],
        topics: [["qué está revisando", ["pull request", "code changes"]], ["qué dispositivo usa", ["laptop", "computer", "notebook"]]],
      },
    ],
  },
  {
    title: "Entrada y salida", focus: "Present simple · Hardware", icon: "hardware", extra: true,
    question: ["What are input and output devices?", "UAT ar ÍN-put and ÁUT-put di-VÁI-siz?", "¿Qué son los dispositivos de entrada y salida?"],
    model: [
      ["Input devices send data to the computer. Examples include a keyboard, a mouse, and a microphone.", "ÍN-put di-VÁI-siz SEND DÉI-ta tu dha kom-PIÚ-ter. Eg-ZÁM-polz in-CLÚD a KÍ-bord, a MÁUS, and a MÁI-kro-foun.", "Los dispositivos de entrada envían datos a la computadora. Por ejemplo, un teclado, un mouse y un micrófono."],
      ["Output devices present data from the computer. Examples include a monitor, speakers, and a printer.", "ÁUT-put di-VÁI-siz pri-ZÉNT DÉI-ta from dha kom-PIÚ-ter. Eg-ZÁM-polz in-CLÚD a MÓ-ni-ter, SPÍ-kerz, and a PRÍN-ter.", "Los dispositivos de salida presentan datos de la computadora. Por ejemplo, un monitor, parlantes y una impresora."],
    ],
    targets: [
      ["input", "ÍN-put", "entrada", "Marcá «IN» y pronunciá la segunda sílaba con una u corta."],
      ["output", "ÁUT-put", "salida", "Uní a y u al inicio y mantené audible la t."],
      ["devices", "di-VÁI-siz", "dispositivos", "La sílaba fuerte es «VÁI». Terminá con una ese que vibra."],
    ],
    topics: [["ejemplos de entrada", ["keyboard", "mouse", "microphone", "scanner", "webcam", "joystick"], 3], ["ejemplos de salida", ["monitor", "speakers", "printer", "headphones", "projector", "display"], 3], ["función de entrada", ["send", "enter", "capture", "collect", "to the computer"]], ["función de salida", ["present", "from the computer", "show", "display", "play", "produce"]]],
  },
  {
    title: "Tecnología y futuro", focus: "Be going to / will · Predicciones", icon: "future", extra: true,
    question: ["How is technology going to change our future?", "JÁU iz tek-NÓ-lo-yi GÓU-ing tu CHÉINY áu-er FIÚ-cher?", "¿Cómo va a cambiar la tecnología nuestro futuro?"],
    model: [
      ["Technology changes fast. AI and automation are going to help developers work faster.", "Tek-NÓ-lo-yi CHÉIN-yiz FAST. ÉI ÁI and o-to-MÉI-shon ar GÓU-ing tu JELP di-VÉ-lo-perz UÉRK FÁS-ter.", "La tecnología cambia rápido. La inteligencia artificial y la automatización van a ayudar a los desarrolladores a trabajar más rápido."],
      ["Cloud tools will make remote work easier.", "KLÁUD TÚLZ uil MÉIK ri-MÓUT UÉRK Í-zi-er.", "Las herramientas en la nube van a facilitar el trabajo remoto."],
      ["I think technology helps people when we use it well.", "Ai THÍNK tek-NÓ-lo-yi JELPS PÍ-pol uen ui IÚZ it UEL.", "Creo que la tecnología ayuda a las personas cuando la usamos bien."],
    ],
    targets: [
      ["technology", "tek-NÓ-lo-yi", "tecnología", "Marcá «NÓ» y pronunciá el final «yi» con un breve sonido de d al empezar."],
      ["automation", "o-to-MÉI-shon", "automatización", "Dale más fuerza a «MÉI» y soltá aire en «sh»."],
      ["cloud", "KLÁUD", "nube", "Juntá a y u en una sílaba y cerrá con una d suave."],
    ],
    topics: [["tendencias tecnológicas", ["ai", "artificial intelligence", "automation", "cloud", "remote work", "robotics"], 2], ["predicción", ["going to", "will", "future"]], ["opinión", ["i think", "i believe", "in my opinion", "to me"]]],
  },
];
