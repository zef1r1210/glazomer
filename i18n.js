/* Глазомер — языки: русский, кыргызча, English.
   L(ru, ky, en) — короткие строки прямо в коде; t(key) — словарь интерфейса. */
let LANG = "ru";
try { LANG = localStorage.getItem("glazomer-lang") || ((navigator.language || "").startsWith("ky") ? "ky" : (navigator.language || "").startsWith("ru") ? "ru" : "ru"); } catch (e) {}
const L = (ru, ky, en) => LANG === "ky" ? (ky ?? ru) : LANG === "en" ? (en ?? ru) : ru;

const STR = {
  homeAria: ["На главную", "Башкы бетке", "Home"],
  quit: ["Завершить", "Бүтүрүү", "Finish"],
  title: ["Интеллектуальный глазомер в математике", "Математикадагы интеллектуалдык көз өлчөм", "Intellectual eye measurer in mathematics"],
  lead: ["Условие точное, а ответ — на глаз. Времени хватит, чтобы понять задачу, но не чтобы посчитать. Ошибка показывает силу воображения.",
         "Шарты так, ал эми жооп — көз менен. Убакыт маселени түшүнүүгө жетет, бирок эсептөөгө жетпейт. Ката элестетүүнүн күчүн көрсөтөт.",
         "The question is exact, the answer is by eye. You have time to understand the problem but not to calculate. Your error shows the power of your imagination."],
  introBtn: ["▶ Интро: откуда эта идея · 30 с", "▶ Интро: бул идея кайдан чыккан · 30 с", "▶ Intro: where the idea comes from · 30 s"],
  aboutLink: ["О методе", "Ыкма жөнүндө", "About the method"],
  tryLbl: ["Разминка: 3 пробных задания. Настоящие задания — ниже, в режимах", "Машыгуу: 3 сыноо тапшырма. Чыныгы тапшырмалар — төмөндө, режимдерде", "Warm-up: 3 practice tries. The real problems are below, in the modes"],
  tryQ: ["Нажмите, где на отрезке число", "Кесиндиде бул сан кайда экенин басыңыз:", "Tap where this number is on the segment:"],
  tryHint: ["Без расчётов — просто на глаз.", "Эсептебей — жөн гана көз менен.", "No calculating — just by eye."],
  more: ["Ещё", "Дагы", "Again"], moreN: ["Ещё ({i} из {n})", "Дагы ({n} ичинен {i})", "Next ({i} of {n})"],
  tryDoneT: ["Разминка закончена. Теперь выберите режим: «Обучение» — с объяснениями и без спешки, «Экзамен» — с таймером и общей оценкой.", "Машыгуу бүттү. Эми режимди тандаңыз: «Үйрөнүү» — түшүндүрмөлөр менен, шашпай; «Сынак» — таймер жана жалпы баа менен.", "Warm-up done. Now pick a mode: “Learning” — with explanations, no rush; “Exam” — with a timer and an overall mark."],
  tryAgainBtn: ["Ещё разминка", "Дагы машыгуу", "Warm up again"],
  youTapped: ["вы нажали", "сиз бастыңыз", "you tapped"],
  miss: ["промах", "ката", "off by"],
  streak: ["серия", "катары менен", "streak"],
  dayH: ["Глазомер дня", "Күндүн көз өлчөмү", "Daily eye measure"],
  dayP: ["5 задач — сегодня одинаковые для всех. Результат можно отправить друзьям.", "5 маселе — бүгүн баарына бирдей. Жыйынтыкты досторуңузга жөнөтсөңүз болот.", "5 problems — the same for everyone today. Share your result with friends."],
  dayDone: ["Сегодня вы уже сыграли. Новый глазомер — завтра.", "Бүгүн ойноп койдуңуз. Жаңысы — эртең.", "You've played today. A new one comes tomorrow."],
  start: ["Начать →", "Баштоо →", "Start →"],
  seeResult: ["Посмотреть результат →", "Жыйынтыкты көрүү →", "See result →"],
  learnH: ["Обучение", "Үйрөнүү", "Learning"],
  learnP: ["Без спешки. После каждой задачи — полное решение и рисунок, который можно двигать и вращать.", "Шашпай. Ар бир маселеден кийин — толук чыгарылыш жана жылдырып, айлантса боло турган сүрөт.", "No rush. After each problem — a full solution and a picture you can move and rotate."],
  learnGo: ["Учиться →", "Үйрөнүү →", "Learn →"],
  contestH: ["Экзамен · соревнование", "Сынак · мелдеш", "Exam · contest"],
  contestP: ["Для класса: общий код варианта, таймер, без подсказок. В конце — результат для учителя.", "Класс үчүн: жалпы вариант коду, таймер, жардамсыз. Аягында — мугалим үчүн жыйынтык.", "For a class: a shared variant code, a timer, no hints. At the end — a result for the teacher."],
  contestGo: ["Соревноваться →", "Мелдешүү →", "Compete →"],
  progressH: ["Ваш прогресс", "Сиздин жетишкендик", "Your progress"],
  clearAll: ["Очистить всё", "Баарын тазалоо", "Clear all"],
  histEmpty: ["Здесь появятся ваши результаты и график, как растёт глазомер.", "Бул жерде жыйынтыктарыңыз жана көз өлчөмүңүздүн өсүү графиги пайда болот.", "Your results and a chart of your progress will appear here."],
  name: ["Имя участника", "Катышуучунун аты", "Participant name"],
  namePh: ["Например, Айпери Т.", "Мисалы, Айпери Т.", "e.g. Aiperi T."],
  code: ["Код варианта (необязательно)", "Вариант коду (милдеттүү эмес)", "Variant code (optional)"],
  codePh: ["Например, AKYLMAN-1", "Мисалы, AKYLMAN-1", "e.g. AKYLMAN-1"],
  codeNote: ["У всех, кто введёт один и тот же код, будут одинаковые задачи — так соревнование честное.", "Бир эле кодду жазгандардын баарына бирдей маселелер чыгат — ошентип мелдеш адилет болот.", "Everyone who enters the same code gets the same problems — that keeps the contest fair."],
  topics: ["Темы", "Темалар", "Topics"],
  tEye: ["Глазомер", "Көз өлчөм", "Eye measure"], tEyeS: ["точка, угол, площадь, центр масс", "чекит, бурч, аянт, масса борбору", "point, angle, area, centre of mass"],
  tMind: ["Вычисление в уме", "Оозеки эсептөө", "Mental estimate"], tMindS: ["треугольник, уравнение, среднее", "үч бурчтук, теңдеме, орточо", "triangle, equation, average"],
  tOnce: ["Одноразовые задачи", "Бир жолку маселелер", "One-time problems"], tOnceS: ["шар в кубе и другие (3D)", "куб ичиндеги шар жана башкалар (3D)", "ball in a cube and others (3D)"],
  howMany: ["Сколько задач", "Канча маселе", "How many problems"],
  pickTopic: ["Выберите хотя бы одну тему.", "Жок дегенде бир теманы тандаңыз.", "Pick at least one topic."],
  go: ["Начать", "Баштоо", "Start"], back: ["Назад", "Артка", "Back"],
  setupLearn: ["Время не ограничено — секундомер просто показывает, сколько вы думали. После каждой задачи — точный ответ, полное решение и рисунок.", "Убакыт чектелбейт — секундомер канча ойлогонуңузду гана көрсөтөт. Ар бир маселеден кийин — так жооп, толук чыгарылыш жана сүрөт.", "No time limit — the stopwatch only shows how long you thought. After each problem — the exact answer, a full solution and a picture."],
  setupContest: ["На каждую задачу {t} секунд, подсказок нет, переход к следующей — автоматический. Только задачи со случайными данными.", "Ар бир маселеге {t} секунд, жардам жок, кийинкисине автоматтык түрдө өтөт. Кокус берилиштүү маселелер гана.", "{t} seconds per problem, no hints, the next one starts automatically. Only problems with random data."],
  estContest: ["Всего <b>{n} задач</b>, по {t} секунд. Это примерно <b>{m} мин</b>. В конце — общая оценка и разбор.", "Баары <b>{n} маселе</b>, ар бирине {t} секунд. Болжол менен <b>{m} мүн</b>. Аягында — жалпы баа жана талдоо.", "<b>{n} problems</b>, {t} seconds each. About <b>{m} min</b>. At the end — the overall mark and a review."],
  estLearn: ["Всего <b>{n} задач</b>. Задачи не повторяются; одноразовые встречаются не больше одного раза.", "Баары <b>{n} маселе</b>. Маселелер кайталанбайт; бир жолкулары бир гана жолу чыгат.", "<b>{n} problems</b>. No repeats; one-time problems appear at most once."],
  taskOf: ["Задача <b>{i}</b> из <b>{n}</b>", "<b>{n}</b> маселенин <b>{i}</b>-си", "Problem <b>{i}</b> of <b>{n}</b>"],
  answer: ["Ответить →", "Жооп берүү →", "Answer →"], answerBtn: ["Ответить", "Жооп берүү", "Answer"],
  answerAria: ["Ваш ответ", "Сиздин жооп", "Your answer"],
  hintNum: ["Дробью (3/7) или десятичным числом (0,43). Enter — ответить.", "Бөлчөк (3/7) же ондук сан (0,43) менен. Enter — жооп берүү.", "As a fraction (3/7) or a decimal (0.43). Enter to answer."],
  hintPoint: ["Нажмите на поле. Точку можно переставить, затем «Ответить».", "Талааны басыңыз. Чекитти жылдырса болот, анан «Жооп берүү».", "Tap the field. You can move the point, then press “Answer”."],
  thinking: ["Вы думаете {s} с · время не ограничено", "Сиз {s} с ойлонуп жатасыз · убакыт чектелбейт", "Thinking for {s} s · no time limit"],
  answeredIn: ["Ответ за {s} с", "{s} с ичинде жооп берилди", "Answered in {s} s"],
  sec: ["с", "с", "s"],
  timeUp: ["Время вышло", "Убакыт бүттү", "Time's up"], accepted: ["Ответ принят", "Жооп кабыл алынды", "Answer received"],
  noAnswer: ["Нет ответа", "Жооп жок", "No answer"], impossible: ["Невозможный ответ", "Мүмкүн эмес жооп", "Impossible answer"],
  exact: ["Точный ответ X₀", "Так жооп X₀", "Exact answer X₀"], yours: ["Ваш ответ X", "Сиздин жооп X", "Your answer X"], error: ["Ошибка", "Ката", "Error"],
  howExact: ["Как решить точно — шаг за шагом", "Кантип так чыгаруу керек — кадам сайын", "How to solve it exactly — step by step"],
  stepsNote: ["Нажмите на шаг — рисунок покажет именно его.", "Кадамды басыңыз — сүрөт ошону көрсөтөт.", "Tap a step — the picture will show it."],
  next: ["Дальше", "Кийинки", "Next"], final: ["Итог", "Жыйынтык", "Results"],
  congrats: ["Поздравляем! Вы почти точно нашли {x}.", "Куттуктайбыз! Сиз {x} дээрлик так таптыңыз.", "Congratulations! You found {x} almost exactly."],
  fromArticle: ["Из статьи П. С. Панкова", "П. С. Панковдун макаласынан", "From P. S. Pankov's article"],
  tryYourself: ["Попробуйте сами ·", "Өзүңүз байкап көрүңүз ·", "Try it yourself ·"],
  you: ["вы", "сиз", "you"], exactW: ["точно", "так", "exact"],
  zones: [["отлично ±10%", "хорошо ±20%", "удовл. ±40%", "плохо"], ["эң жакшы ±10%", "жакшы ±20%", "канааттан. ±40%", "начар"], ["excellent ±10%", "good ±20%", "fair ±40%", "poor"]],
  scaleAria: ["Ваш ответ на шкале ошибки", "Сиздин жооп ката шкаласында", "Your answer on the error scale"],
  excWord: ["«отлично»", "«эң жакшы»", "“excellent”"], avgErr: ["средняя ошибка", "орточо ката", "average error"], timeW: ["время", "убакыт", "time"], variant: ["вариант", "вариант", "variant"],
  share: ["Поделиться результатом", "Жыйынтык менен бөлүшүү", "Share result"], again: ["Ещё раз", "Дагы бир жолу", "Play again"], copied: ["Скопировано — вставьте в чат", "Көчүрүлдү — чатка коюңуз", "Copied — paste it into a chat"],
  reviewH: ["Разбор задач", "Маселелерди талдоо", "Review"], reviewNote: ["Откройте задачу, чтобы увидеть решение и подвигать рисунок.", "Чыгарылышын көрүп, сүрөттү жылдыруу үчүн маселени ачыңыз.", "Open a problem to see the solution and play with the picture."],
  yoursShort: ["ваш", "сиздики", "yours"],
  ofPts: ["из {m} баллов · {p}%", "{m} упайдан · {p}%", "of {m} points · {p}%"],
  dayToday: ["общий на сегодня", "бүгүнкү жалпы", "today's shared"], random: ["случайный", "кокус", "random"],
  modeContest: ["Соревнование", "Мелдеш", "Contest"], modeDay: ["Глазомер дня", "Күндүн көз өлчөмү", "Daily eye measure"], modeLearn: ["Обучение", "Үйрөнүү", "Learning"],
  shareTitleContest: ["Глазомер · соревнование", "Көз өлчөм · мелдеш", "Eye measurer · contest"], shareTitleLearn: ["Глазомер · обучение", "Көз өлчөм · үйрөнүү", "Eye measurer · learning"],
  variantW: ["Вариант", "Вариант", "Variant"], avgErrCap: ["Средняя ошибка", "Орточо ката", "Average error"],
  outOf: ["{p} из {m}", "{m} ичинен {p}", "{p} of {m}"],
  delAria: ["Удалить этот результат", "Бул жыйынтыкты өчүрүү", "Delete this result"],
  confirmLeave: ["Выйти? Результат этой попытки не сохранится.", "Чыгасызбы? Бул аракеттин жыйынтыгы сакталбайт.", "Leave? This attempt won't be saved."],
  confirmFinish: ["Завершить и посмотреть итог по решённым задачам?", "Бүтүрүп, чыгарылган маселелер боюнча жыйынтыкты көрөсүзбү?", "Finish and see results for the problems you've done?"],
  confirmClear: ["Удалить всю историю?", "Бүт тарыхты өчүрөсүзбү?", "Delete all history?"],
  chartAria: ["График результатов последних попыток", "Акыркы аракеттердин графиги", "Chart of recent results"], chartLine: ["80% — «отлично»", "80% — «эң жакшы»", "80% — “excellent”"],
  skip: ["Пропустить ✕", "Өткөрүп жиберүү ✕", "Skip ✕"], introHint: ["Нажмите на картинку справа — дальше, слева — назад", "Сүрөттүн оң жагын бассаңыз — алдыга, сол жагын — артка", "Tap the right side of the picture to go forward, the left to go back"],
  tryNow: ["Попробовать", "Байкап көрүү", "Try it"],
  authorName: ["Павел Сергеевич Панков", "Павел Сергеевич Панков", "Pavel S. Pankov"],
  authorRole: ["математик, автор метода «интеллектуальный глазомер»", "математик, «интеллектуалдык көз өлчөм» ыкмасынын автору", "mathematician, author of the “intellectual eye measurer” method"],
  aboutH: ["О методе", "Ыкма жөнүндө", "About the method"], introAgain: ["Смотреть интро · 30 с", "Интрону көрүү · 30 с", "Watch intro · 30 s"],
  footer: ["Метод и задачи: П. С. Панков, «Independent Learning for Open Society», Фонд «Сорос-Кыргызстан», 1996. Программа: Изабелла Жусупова.", "Ыкма жана маселелер: П. С. Панков, «Independent Learning for Open Society», «Сорос-Кыргызстан» фонду, 1996. Программа: Изабелла Жусупова.", "Method and problems: P. S. Pankov, “Independent Learning for Open Society”, Soros Foundation Kyrgyzstan, 1996. Program: Izabella Zhusupova."],
  themeAria: ["Сменить тему", "Теманы алмаштыруу", "Switch theme"], langAria: ["Язык", "Тил", "Language"],
  kyNote: ["", "Кыргызча котормо даярдалып жатат — ката көрсөңүз, бизге жазыңыз.", ""],
  // --- v6 ---
  fmtH: ["Формат ответа", "Жооптун түрү", "Answer format"],
  fmtNum: ["Одно число", "Бир сан", "One number"], fmtNumS: ["как обычно", "адаттагыдай", "as usual"],
  fmtInt: ["Интервал «от — до»", "Аралык «...дан ...га чейин»", "Interval “from — to”"], fmtIntS: ["узнаете, верно ли оцениваете себя", "өзүңүздү туура баалаганыңызды билесиз", "find out if you judge yourself well"],
  from: ["от", "...дан", "from"], to: ["до", "...га чейин", "to"],
  hintInt: ["Введите границы, между которыми точно лежит ответ. Чем уже интервал, тем выше оценка, но если ответ не внутри — минус балл.", "Жооп сөзсүз жата турган чектерди жазыңыз. Аралык канча тар болсо, баа ошончо жогору, бирок жооп ичинде болбосо — бир упай кемийт.", "Enter bounds the answer surely lies between. The narrower, the higher the mark — but if the answer is outside, you lose a point."],
  inside: ["✓ внутри", "✓ ичинде", "✓ inside"], outside: ["✗ мимо", "✗ сыртта", "✗ outside"], widthW: ["Ширина", "Туурасы", "Width"], hitW: ["Попадание", "Тийүү", "Hit"],
  miss: ["Мимо интервала", "Аралыктан тышкары", "Missed the interval"],
  selfOver: ["Вы переоцениваете себя: интервалы слишком узкие, и ответ часто оказывается снаружи.", "Сиз өзүңүздү ашыкча баалайсыз: аралыктар өтө тар, жооп көп учурда сыртта калат.", "You overestimate yourself: your intervals are too narrow and often miss."],
  selfUnder: ["Вы недооцениваете себя: ответ всегда внутри, интервалы можно смело сужать.", "Сиз өзүңүздү жетишсиз баалайсыз: жооп дайыма ичинде, аралыктарды тарыта берсеңиз болот.", "You underestimate yourself: the answer is always inside — you can narrow your intervals."],
  selfOk: ["Самооценка точная: интервалы узкие и почти всегда верные.", "Өзүн-өзү баалоо так: аралыктар тар жана дээрлик дайыма туура.", "Accurate self-assessment: narrow intervals that are almost always right."],
  selfH: ["Самооценка", "Өзүн-өзү баалоо", "Self-assessment"],
  retryWarn: ["С этим кодом и именем на этом устройстве уже есть результат. Новая попытка будет помечена как повторная.", "Бул код жана ат менен бул түзмөктө жыйынтык бар. Жаңы аракет кайталанган деп белгиленет.", "This device already has a result for this code and name. A new attempt will be marked as a retry."],
  retryMark: ["повторная попытка", "кайталанган аракет", "retry"], leftPage: ["уходил(а) со страницы: {n}", "барактан чыккан: {n}", "left the page: {n}"],
  leftWarn: ["Вы ушли со страницы — это будет видно учителю.", "Сиз барактан чыктыңыз — муну мугалим көрөт.", "You left the page — your teacher will see this."],
  resCode: ["Код результата для учителя", "Мугалим үчүн жыйынтык коду", "Result code for the teacher"],
  teacherBtn: ["Я учитель: собрать результаты", "Мен мугалиммин: жыйынтыктарды чогултуу", "I'm a teacher: collect results"],
  teacherH: ["Результаты класса", "Класстын жыйынтыктары", "Class results"],
  teacherP: ["Попросите учеников нажать «Поделиться результатом» и прислать текст в общий чат. Скопируйте все сообщения сразу и вставьте сюда — таблица соберётся сама.", "Окуучулардан «Жыйынтык менен бөлүшүү» баскычын басып, текстти жалпы чатка жөнөтүүнү сураныңыз. Бардык билдирүүлөрдү бир жолу көчүрүп, бул жерге коюңуз — таблица өзү түзүлөт.", "Ask students to tap “Share result” and send the text to a group chat. Copy all the messages at once and paste them here — the table builds itself."],
  teacherPh: ["Вставьте сюда сообщения учеников…", "Окуучулардын билдирүүлөрүн бул жерге коюңуз…", "Paste students' messages here…"],
  colPlace: ["Место", "Орун", "Place"], colName: ["Имя", "Аты", "Name"], colPts: ["Баллы", "Упайлар", "Points"], colAvg: ["Ср. ошибка", "Орт. ката", "Avg error"], colFlags: ["Отметки", "Белгилер", "Flags"],
  found: ["Найдено результатов: {n}", "Табылган жыйынтыктар: {n}", "Results found: {n}"], copyTable: ["Скопировать таблицу", "Таблицаны көчүрүү", "Copy table"],
  noName: ["без имени", "атсыз", "no name"],
  example: ["Пример", "Мисал", "Example"],
  sameAgain: ["Ещё такую же", "Дагы ушундайды", "Another like this"],
  kbHint: ["С клавиатуры: стрелки двигают крестик, Shift — мельче, Enter — ответить.", "Клавиатурадан: жебелер крестикти жылдырат, Shift — майдараак, Enter — жооп берүү.", "Keyboard: arrows move the cross, Shift for fine steps, Enter to answer."],
  exportBtn: ["Сохранить в файл", "Файлга сактоо", "Save to file"], importBtn: ["Загрузить из файла", "Файлдан жүктөө", "Load from file"],
  imported: ["Загружено результатов: {n}", "Жүктөлгөн жыйынтыктар: {n}", "Results loaded: {n}"], importBad: ["Не получилось прочитать файл — нужен файл, сохранённый этим сайтом.", "Файлды окуу мүмкүн болгон жок — бул сайт сактаган файл керек.", "Couldn't read the file — use one saved by this site."],
  moreAbout: ["Статья 1996 года, гипотеза, оценка, урок для учителя, история", "1996-жылкы макала, гипотеза, баалоо, мугалим үчүн сабак, тарых", "The 1996 article, hypothesis, marking, a lesson for teachers, history"],
  moreKids: ["Игра без чисел: найди точку, которой не хватает", "Сансыз оюн: жетишпеген чекитти тап", "A game without numbers: find the missing dot"],
  level: ["уровень", "деңгээл", "level"], levelUp: ["Уровень этой задачи повышен ↑", "Бул маселенин деңгээли көтөрүлдү ↑", "Level up for this task ↑"],
  retryNo: ["Пока далеко. Подсказка:", "Азырынча алыс. Кеңеш:", "Still far off. Hint:"], retryMiss: ["Ответ не попал в интервал. Подсказка:", "Жооп аралыкка кирген жок. Кеңеш:", "The answer is outside your interval. Hint:"],
  retryTry: ["Попробуйте ещё раз — ответ покажем после второй попытки.", "Дагы бир жолу аракет кылыңыз — жоопту экинчи аракеттен кийин көрсөтөбүз.", "Try once more — we'll show the answer after the second try."],
  secondTry: ["(со второй попытки)", "(экинчи аракеттен)", "(on the second try)"],
  forged: ["баллы изменены (было {c}, пересчитано)", "упайлар өзгөртүлгөн ({c} болчу, кайра эсептелди)", "points edited (claimed {c}, recalculated)"],
  unverified: ["не проверено", "текшерилген жок", "not verified"], attempts: ["попыток: {n}", "аракеттер: {n}", "attempts: {n}"], notCounted: ["не в зачёт", "эсепке кирбейт", "not counted"],
  teacherCheck: ["Баллы пересчитываются здесь заново по ответам учеников — подправить свои баллы в тексте не получится. Если ученик проходил вариант несколько раз, в зачёт идёт первая попытка.", "Упайлар бул жерде окуучулардын жооптору боюнча кайра эсептелет — тексттеги упайларды өзгөртүүгө болбойт. Эгер окуучу вариантты бир нече жолу өтсө, биринчи аракет эсепке кирет.", "Points are recalculated here from the students' answers — editing the points in the text won't work. If a student took the variant several times, the first attempt counts."],
  hotH: ["Для малышей: горячо — холодно", "Кичинекейлер үчүн: ысык — суук", "For little ones: hot and cold"],
  hotP: ["Рисунок почти симметричный — одной точки не хватает. Водите пальцем: чем ближе, тем ярче рисунок. Нажмите, где точка должна быть.", "Сүрөт дээрлик симметриялуу — бир чекит жетишпейт. Манжаңызды жылдырыңыз: канча жакын болсо, сүрөт ошончо жарык. Чекит турушу керек болгон жерди басыңыз.", "The picture is almost symmetric — one dot is missing. Move your finger: the closer you are, the brighter it glows. Tap where the dot belongs."],
  cold: ["Холодно", "Суук", "Cold"], warm: ["Теплее", "Жылыраак", "Warmer"], hot: ["Горячо!", "Ысык!", "Hot!"], foundIt: ["Нашёл! 🎉", "Таптың! 🎉", "Found it! 🎉"], newPic: ["Новый рисунок", "Жаңы сүрөт", "New picture"],
  thNote: ["Пороги оценок для разных задач пока предварительные — их выбирали по совету статьи «под сложность задачи» и согласуют с автором.", "Ар кандай маселелер үчүн баа чектери азырынча алдын ала — алар макаланын «маселенин татаалдыгына жараша» деген кеңеши боюнча тандалган жана автор менен макулдашылат.", "Mark thresholds for different tasks are preliminary — chosen per the article's advice to fit task difficulty, and being agreed with the author."],
  tPhys: ["Физика и статистика", "Физика жана статистика", "Physics & statistics"], tPhysS: ["камень, разброс чисел, парабола, ломаная", "таш, сандардын чачырандылыгы, парабола, сынык сызык", "stone, spread of numbers, parabola, broken line"],
  grades: [["Отлично", "Хорошо", "Удовлетворительно", "Плохо"], ["Эң жакшы", "Жакшы", "Канааттандырарлык", "Начар"], ["Excellent", "Good", "Fair", "Poor"]],
};
const GKEYS = ["excellent", "good", "sat", "bad"], GPTS = { excellent: 3, good: 2, sat: 1, bad: 0, miss: -1 }, GEMO = { excellent: "🟦", good: "⬜", sat: "🟨", bad: "🟥", miss: "⬛" };
const LI = () => LANG === "ky" ? 1 : LANG === "en" ? 2 : 0;
function t(key, vars) { const e = STR[key]; let s = e ? e[LI()] : key; if (vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]); return s; }
const gName = g => g === "miss" ? t("miss") : STR.grades[LI()][GKEYS.indexOf(g)];
function applyStatic() {
  document.documentElement.lang = LANG;
  document.title = t("title");
  document.querySelectorAll("[data-i]").forEach(el => el.textContent = t(el.dataset.i));
  document.querySelectorAll("[data-ih]").forEach(el => el.innerHTML = t(el.dataset.ih));
  document.querySelectorAll("[data-ph]").forEach(el => el.placeholder = t(el.dataset.ph));
  document.querySelectorAll("[data-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.aria)));
  document.querySelectorAll(".langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === LANG));
  const ab = $("aboutBody"); if (ab) ab.innerHTML = ABOUT[LANG];
}

/* ---------- раздел «О методе» ---------- */
const ABOUT = {
ru: `<p class="about-lead">В 1996 году математик Павел Сергеевич Панков опубликовал в сборнике фонда «Сорос-Кыргызстан» статью «Independent Learning for Open Society». Ниже — её главные идеи, на которых построен этот сайт.</p>
<div class="chapters">
<details open><summary><span>Зачем это нужно</span></summary><div class="ch">
<p>Каждый предмет в школе приходит вместе со своими обозначениями и терминами. Автор замечает три проблемы. Ученики путают содержание предмета с его формой и не видят, где это пригодится в жизни. Многих способных людей пугают сами обозначения, и они даже не пробуют учиться. А те, кто лучше знает язык обучения, получают преимущество над остальными.</p>
<p>Поэтому он предлагает <em>независимое обучение</em>: учить и проверять так, чтобы как можно меньше зависеть от языка и условных значков. Одна из возможностей программы, которые он перечисляет, — выбор языка общения. Поэтому сайт работает на русском, кыргызском и английском. Метод не заменяет обычную школу, а делает её разнообразнее.</p></div></details>
<details><summary><span>Главная гипотеза</span></summary><div class="ch">
<p>Обычно науку связывают с жизнью так: берут известную формулу и решают ей реальную задачу. Панков предлагает обратное — использовать жизненный опыт, чтобы учить науку. Идея восходит к «опережающему обучению» психолога Льва Выготского.</p>
<blockquote>Многое по-настоящему полезное знание уже есть у нас в голове — «заранее», хотя и в приближённой форме.</blockquote>
<p>Пример из статьи: какую часть куба занимает вписанный шар? Инженеры и опытные рабочие обычно говорят «половина» — и почти попадают (точно π/6 ≈ 0,52). Студенты, знающие формулы, чаще отвечают от 2/3 до 9/10.</p></div></details>
<details><summary><span>Что такое задача на глазомер</span></summary><div class="ch">
<p>По определению из статьи, у такой задачи:</p>
<ul class="ticks"><li>условие строгое, а ответ может быть только приближённым;</li><li>пользоваться ничем нельзя — ни калькулятором, ни бумагой, ни справочником;</li><li>на ответ около 20–30 секунд, чтобы не успеть посчитать в уме.</li></ul>
<p>Условие и ответ бывают в трёх формах: <b>словами</b>, <b>числом</b> или — лучше всего — <b>рисунком</b>. На сайте есть «рисунок → число» (угол, площадь), «рисунок → рисунок» (центр масс) и «слова → число» (уравнение, шар в кубе).</p>
<p>Автор советует объяснять задачу примером, а не длинным текстом, а новые термины давать в момент успеха: «Поздравляем! Вы почти точно нашли площадь фигуры».</p></div></details>
<details><summary><span>Как оценивается ответ</span></summary><div class="ch">
<div class="grid4"><div><b>Отлично</b>ошибка до 10%</div><div><b>Хорошо</b>10–20%</div><div><b>Удовл.</b>20–40%</div><div><b>Плохо</b>больше 40%</div></div>
<p>Обычная относительная ошибка — |1 − X/X₀|. Автор предлагает другую: <b>|ln(X/X₀)|</b>. Рядом с правильным ответом они почти совпадают, но логарифм честно работает для любых положительных чисел: ответ «в 10 раз больше» и «в 10 раз меньше» наказывается одинаково.</p>
<p>Если ответ заведомо невозможен — например, среднее меньше самого маленького числа, — оценка «плохо» в любом случае. Если ответ — точка на рисунке, считается расстояние до правильной точки.</p></div></details>
<details><summary><span>Для учителя: урок с глазомером</span></summary><div class="ch">
<ol class="seq"><li>«Закройте глаза. Представьте… Сколько? Запишите и покажите». Любой разумный ответ показывает, что ученик готов к теме.</li><li>Ученики спрашивают: «А кто прав?» — «Чтобы узнать, нужно выучить закон…»</li><li>Учитель строго объясняет формулу.</li><li>В конце урока класс считает точный ответ.</li><li>Все возвращаются к своим записям, и учитель объявляет чемпиона глазомера.</li></ol>
<p>Из опыта автора: чемпионом часто становится «слабый» ученик, потому что «отличники», несмотря на запрет, пытаются что-то считать. После этого чемпион обычно начинает учиться лучше. Использовать метод автор советует редко — 4–5 раз в год.</p>
<p>Для класса на сайте есть режим «Соревнование»: учитель придумывает код варианта, и у всех с этим кодом будут одинаковые задачи.</p></div></details>
<details><summary><span>История</span></summary><div class="ch">
<p>Впервые такие задачи дали как дополнительное неофициальное соревнование на XXI Всесоюзной математической олимпиаде школьников во Фрунзе (так тогда назывался Бишкек) в 1987 году. Участникам и руководителям команд метод понравился.</p>
<p>Источник: P. S. Pankov. Independent Learning for Open Society // Сборник по итогам семинаров программы «Поддержка высшего образования». — Фонд «Сорос-Кыргызстан», Бишкек, 1996. — Вып. 3, с. 27–38.</p></div></details>
<details><summary><span>Что из статьи, а что добавлено на сайте</span></summary><div class="ch">
<p><b>Из статьи:</b> идея и определение задачи на глазомер; шаги «случайные данные → точный ответ → условие → ответ → сравнение»; оценка через |ln(X/X₀)| и границы 10/20/40%; «невозможный ответ» = «плохо»; интервальные ответы; одноразовые и случайные задачи; примеры 6, 8, 9, 13, 16–19, 23–25, 27; урок для учителя; выбор языка.</p>
<p><b>Решения сайта (предварительные, согласуются с автором):</b> 20 секунд на задачу; границы для точек 5/10/20% ширины поля; границы для интервалов; одноразовых задач не больше трети; уровни сложности; вторая попытка в обучении; 7 одноразовых задач, которых нет в статье (отмечены в разборе); кыргызский и английский переводы — проверяются.</p></div></details>
</div>`,
ky: `<p class="about-lead">1996-жылы математик Павел Сергеевич Панков «Сорос-Кыргызстан» фондунун жыйнагында «Independent Learning for Open Society» деген макаласын жарыялаган. Төмөндө — бул сайт курулган негизги идеялар.</p>
<div class="chapters">
<details open><summary><span>Бул эмне үчүн керек</span></summary><div class="ch">
<p>Мектептеги ар бир сабак өзүнүн белгилери жана терминдери менен келет. Автор үч көйгөйдү белгилейт. Окуучулар сабактын мазмунун анын формасы менен чаташтырып, аны турмушта кайда колдонорун көрбөйт. Көптөгөн жөндөмдүү адамдар белгилерден коркуп, окууга аракет да кылбайт. Ал эми окутуу тилин жакшы билгендер башкалардан артыкчылык алат.</p>
<p>Ошондуктан ал <em>көз карандысыз окутууну</em> сунуштайт: тилге жана шарттуу белгилерге мүмкүн болушунча аз көз каранды болгон окутуу жана текшерүү. Программанын мүмкүнчүлүктөрүнүн бири катары ал баарлашуу тилин тандоону атайт. Ошол үчүн сайт орус, кыргыз жана англис тилдеринде иштейт. Ыкма кадимки мектепти алмаштырбайт, аны ар түрдүү кылат.</p></div></details>
<details><summary><span>Негизги гипотеза</span></summary><div class="ch">
<p>Адатта илимди турмуш менен мындайча байланыштырышат: белгилүү формуланы алып, аны менен чыныгы маселени чыгарышат. Панков тескерисин сунуштайт — илимди үйрөтүү үчүн турмуштук тажрыйбаны колдонуу. Бул идея психолог Лев Выготскийдин «алдыга озуп окутуу» идеясына барып такалат.</p>
<blockquote>Чындап пайдалуу билимдин көбү биздин башыбызда «алдын ала» бар — бирок болжолдуу түрдө.</blockquote>
<p>Макаладагы мисал: кубга сызылган шар кубдун канча бөлүгүн ээлейт? Инженерлер жана тажрыйбалуу жумушчулар адатта «жарымын» дешет — жана дээрлик туура табышат (так π/6 ≈ 0,52). Формулаларды билген студенттер көбүнчө 2/3төн 9/10го чейин деп жооп беришет.</p></div></details>
<details><summary><span>Көз өлчөм маселеси деген эмне</span></summary><div class="ch">
<p>Макаладагы аныктама боюнча мындай маселеде:</p>
<ul class="ticks"><li>шарты так, ал эми жообу болжолдуу гана болушу мүмкүн;</li><li>эч нерсе колдонууга болбойт — калькулятор да, кагаз да, маалымдама да;</li><li>жоопко 20–30 секунддай берилет — оозеки эсептеп үлгүрбөш үчүн.</li></ul>
<p>Шарт жана жооп үч түрдө болот: <b>сөз менен</b>, <b>сан менен</b> же — эң жакшысы — <b>сүрөт менен</b>. Сайтта «сүрөт → сан» (бурч, аянт), «сүрөт → сүрөт» (масса борбору) жана «сөз → сан» (теңдеме, куб ичиндеги шар) бар.</p>
<p>Автор маселени узун текст менен эмес, мисал менен түшүндүрүүнү, ал эми жаңы терминдерди ийгилик учурунда берүүнү сунуштайт: «Куттуктайбыз! Сиз фигуранын аянтын дээрлик так таптыңыз».</p></div></details>
<details><summary><span>Жооп кантип бааланат</span></summary><div class="ch">
<div class="grid4"><div><b>Эң жакшы</b>ката 10%га чейин</div><div><b>Жакшы</b>10–20%</div><div><b>Канааттан.</b>20–40%</div><div><b>Начар</b>40%дан ашык</div></div>
<p>Кадимки салыштырмалуу ката — |1 − X/X₀|. Автор башкасын сунуштайт: <b>|ln(X/X₀)|</b>. Туура жоопко жакын болгондо экөө дээрлик бирдей, бирок логарифм каалаган оң сандар үчүн адилет иштейт: «10 эсе чоң» жана «10 эсе кичине» жооп бирдей жазаланат.</p>
<p>Эгер жооп мүмкүн эмес болсо — мисалы, орточо эң кичине сандан аз болсо — баа ар кандай учурда «начар». Жооп сүрөттөгү чекит болсо, туура чекитке чейинки аралык эсептелет.</p></div></details>
<details><summary><span>Мугалим үчүн: көз өлчөм менен сабак</span></summary><div class="ch">
<ol class="seq"><li>«Көзүңүздү жумуңуз. Элестетиңиз… Канча? Жазып, көрсөтүңүз». Ар кандай акылга сыярлык жооп окуучу темага даяр экенин көрсөтөт.</li><li>Окуучулар сурашат: «Ким туура?» — «Аны билүү үчүн мыйзамды үйрөнүшүбүз керек…»</li><li>Мугалим формуланы так түшүндүрөт.</li><li>Сабактын аягында класс так жоопту эсептейт.</li><li>Баары өз жазууларына кайтып, мугалим көз өлчөм чемпионун жарыялайт.</li></ol>
<p>Автордун тажрыйбасынан: чемпион көбүнчө «начар» окуучу болуп калат, анткени «отличниктер» тыюу салынганына карабай бир нерсе эсептөөгө аракет кылышат. Андан кийин чемпион адатта жакшыраак окуй баштайт. Автор ыкманы сейрек — жылына 4–5 жолу колдонууну сунуштайт.</p>
<p>Класс үчүн сайтта «Мелдеш» режими бар: мугалим вариант кодун ойлоп табат, ошол код менен киргендердин баарына бирдей маселелер чыгат.</p></div></details>
<details><summary><span>Тарых</span></summary><div class="ch">
<p>Мындай маселелер биринчи жолу 1987-жылы Фрунзеде (Бишкек ошондо ушундай аталчу) өткөн мектеп окуучуларынын XXI Бүткүл союздук математикалык олимпиадасында кошумча расмий эмес мелдеш катары берилген. Катышуучуларга жана команда жетекчилерине ыкма жаккан.</p>
<p>Булак: P. S. Pankov. Independent Learning for Open Society // «Жогорку билимди колдоо» программасынын семинарларынын жыйынтыгы боюнча жыйнак. — «Сорос-Кыргызстан» фонду, Бишкек, 1996. — 3-чыгарылыш, 27–38-б.</p></div></details>
<details><summary><span>Эмне макаладан алынды, эмне сайтта кошулду</span></summary><div class="ch">
<p><b>Макаладан:</b> көз өлчөм маселесинин идеясы жана аныктамасы; «кокус берилиштер → так жооп → шарт → жооп → салыштыруу» кадамдары; |ln(X/X₀)| аркылуу баалоо жана 10/20/40% чектери; «мүмкүн эмес жооп» = «начар»; аралык жооптор; бир жолку жана кокус маселелер; 6, 8, 9, 13, 16–19, 23–25, 27-мисалдар; мугалим үчүн сабак; тил тандоо.</p>
<p><b>Сайттын чечимдери (алдын ала, автор менен макулдашылат):</b> маселеге 20 секунд; чекиттер үчүн талаанын туурасынын 5/10/20% чектери; аралыктар үчүн чектер; бир жолку маселелер үчтөн бирден ашпайт; татаалдык деңгээлдери; үйрөнүүдөгү экинчи аракет; макалада жок 7 бир жолку маселе (талдоодо белгиленген); кыргызча жана англисче котормолор — текшерилүүдө.</p></div></details>
</div>`,
en: `<p class="about-lead">In 1996 the mathematician Pavel S. Pankov published the article “Independent Learning for Open Society” in a collection by the Soros Foundation Kyrgyzstan. Below are its main ideas — the ones this site is built on.</p>
<div class="chapters">
<details open><summary><span>Why it matters</span></summary><div class="ch">
<p>Every school subject comes with its own notation and terms. The author points out three problems. Students confuse a subject's content with its form and don't see where it applies in real life. Many able people are scared off by the notation and never try. And those who know the language of teaching best get an advantage over everyone else.</p>
<p>So he proposes <em>Independent Learning</em>: ways of teaching and assessment that depend as little as possible on language and conventional symbols. One of the features he lists for such software is choosing the language of communication — that's why this site works in Russian, Kyrgyz and English. The method doesn't replace ordinary school; it makes it more varied.</p></div></details>
<details><summary><span>The main hypothesis</span></summary><div class="ch">
<p>Science is usually connected to life by applying a known formula to a real task. Pankov suggests the opposite: use practical experience to teach science. The idea goes back to psychologist Lev Vygotsky's “advancing learning”.</p>
<blockquote>Much of really useful knowledge is already in our minds “in advance” — although in an approximate form.</blockquote>
<p>An example from the article: what fraction of a cube does an inscribed ball occupy? Engineers and skilled workers usually say “half” — and are nearly right (exactly π/6 ≈ 0.52). Students who know the formulas tend to answer between 2/3 and 9/10.</p></div></details>
<details><summary><span>What an eye-measurer problem is</span></summary><div class="ch">
<p>By the article's definition, such a problem has:</p>
<ul class="ticks"><li>a strict condition, while the answer can only be approximate;</li><li>no tools allowed — no calculator, paper or reference book;</li><li>about 20–30 seconds to answer, so there's no time to calculate in your head.</li></ul>
<p>Conditions and answers come in three forms: <b>words</b>, <b>numbers</b> or — best of all — <b>pictures</b>. This site has “picture → number” (angle, area), “picture → picture” (centre of mass) and “words → number” (equation, ball in a cube).</p>
<p>The author advises explaining a task with an example rather than a long text, and introducing new terms at the moment of success: “Congratulations! You found the area of the figure almost exactly.”</p></div></details>
<details><summary><span>How answers are marked</span></summary><div class="ch">
<div class="grid4"><div><b>Excellent</b>error under 10%</div><div><b>Good</b>10–20%</div><div><b>Fair</b>20–40%</div><div><b>Poor</b>over 40%</div></div>
<p>The usual relative error is |1 − X/X₀|. The author suggests another: <b>|ln(X/X₀)|</b>. Near the right answer the two almost coincide, but the logarithm works fairly for any positive numbers: “10 times too big” and “10 times too small” are penalised equally.</p>
<p>If an answer is obviously impossible — say, an average smaller than the smallest number — the mark is “poor” regardless. If the answer is a point in a picture, the distance to the right point is measured.</p></div></details>
<details><summary><span>For teachers: a lesson with the eye measurer</span></summary><div class="ch">
<ol class="seq"><li>“Close your eyes. Imagine… How much? Write it down and show me.” Any reasonable answer shows the student is ready for the topic.</li><li>Students ask: “Who's right?” — “To find out, we need to learn the law of…”</li><li>The teacher explains the formula strictly.</li><li>At the end of the lesson the class calculates the exact answer.</li><li>Everyone goes back to their first answers, and the teacher announces the eye-measurer champion.</li></ol>
<p>From the author's experience: the champion is often a “weak” student, because the “top” students try to calculate despite the rule. Afterwards the champion usually starts doing better. The author recommends using the method rarely — 4–5 times a year.</p>
<p>For a class, this site has a Contest mode: the teacher makes up a variant code, and everyone with that code gets the same problems.</p></div></details>
<details><summary><span>History</span></summary><div class="ch">
<p>Such problems were first given as an extra, unofficial competition at the 21st USSR National Mathematical Olympiad for secondary schools in Frunze (now Bishkek) in 1987. Participants and team leaders liked the approach.</p>
<p>Source: P. S. Pankov. Independent Learning for Open Society // Collection of papers of the “Higher Education Support” programme seminars. — Soros Foundation Kyrgyzstan, Bishkek, 1996. — Issue 3, pp. 27–38.</p></div></details>
<details><summary><span>What comes from the article and what the site adds</span></summary><div class="ch">
<p><b>From the article:</b> the idea and definition of an eye-measurer problem; the steps “random data → exact answer → condition → answer → comparison”; marking by |ln(X/X₀)| with 10/20/40% boundaries; “impossible answer” = “poor”; interval answers; one-time vs random problems; Examples 6, 8, 9, 13, 16–19, 23–25, 27; the teacher's lesson; language choice.</p>
<p><b>Site decisions (preliminary, being agreed with the author):</b> 20 seconds per problem; 5/10/20% of field width for point answers; interval boundaries; one-time problems at most a third; difficulty levels; a second try in learning mode; 7 one-time problems not in the article (marked in the review); Kyrgyz and English translations — under review.</p></div></details>
</div>`,
};
