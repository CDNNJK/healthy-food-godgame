const QUESTIONS = [
  { level: 1, category: 'Напитки', emoji: '💧', text: 'Что лучше пить каждый день?', answers: ['Воду', 'Сладкую газировку', 'Энергетик'], correct: 0, hint: 'Подумай, где нет лишнего сахара.', info: 'Вода помогает организму работать и не добавляет лишний сахар.' },
  { level: 1, category: 'Завтрак', emoji: '🥣', text: 'Зачем нужен завтрак перед школой?', answers: ['Чтобы были силы и внимание', 'Чтобы быстрее устать', 'Чтобы не есть весь день'], correct: 0, hint: 'Завтрак — это заряд на начало дня.', info: 'Полезный завтрак помогает лучше думать и меньше отвлекаться на голод.' },
  { level: 1, category: 'Перекус', emoji: '🍎', text: 'Какой перекус чаще будет полезнее?', answers: ['Яблоко или йогурт', 'Большая пачка чипсов', 'Газировка'], correct: 0, hint: 'Выбирай то, где есть польза для организма.', info: 'Фрукты, йогурт, сыр или орехи обычно лучше подходят для перекуса.' },
  { level: 1, category: 'Овощи', emoji: '🥕', text: 'Что лучше добавить к обеду?', answers: ['Овощной салат', 'Только конфеты', 'Только соус'], correct: 0, hint: 'Вспомни, что делает тарелку ярче и полезнее.', info: 'Овощи добавляют витамины и клетчатку, поэтому обед становится более сбалансированным.' },
  { level: 1, category: 'Сладости', emoji: '🍬', text: 'Как лучше относиться к сладостям?', answers: ['Есть иногда, не вместо еды', 'Заменять ими обед', 'Есть только сладкое'], correct: 0, hint: 'Сладкое может быть угощением, но не основой питания.', info: 'Сладости не запрещены полностью, но лучше есть их редко и не вместо нормальной еды.' },
  { level: 1, category: 'Кости и зубы', emoji: '🥛', text: 'Какие продукты помогают получать кальций?', answers: ['Творог, йогурт, сыр', 'Леденцы', 'Газировка'], correct: 0, hint: 'Кальций часто связывают с молочными продуктами.', info: 'Молочные продукты содержат кальций, важный для костей и зубов.' },
  { level: 1, category: 'Движение', emoji: '🏃', text: 'Что вместе с питанием помогает быть здоровее?', answers: ['Прогулки и активные игры', 'Только экран весь день', 'Пропуск сна'], correct: 0, hint: 'Организму нужно не только есть, но и двигаться.', info: 'Питание, сон и движение вместе помогают организму чувствовать себя лучше.' },
  { level: 1, category: 'Разнообразие', emoji: '🌈', text: 'Что значит разнообразное питание?', answers: ['Есть продукты из разных групп', 'Каждый день только макароны', 'Есть только конфеты'], correct: 0, hint: 'Разные продукты дают разные полезные вещества.', info: 'Разнообразная тарелка помогает получать больше разных полезных веществ.' },
  { level: 1, category: 'Режим', emoji: '⏰', text: 'Что лучше сделать, если сильно проголодался после уроков?', answers: ['Съесть нормальный перекус', 'Терпеть до ночи', 'Выпить только газировку'], correct: 0, hint: 'Перекус может быть полезным и небольшим.', info: 'Нормальный перекус помогает не переедать позже и поддерживает силы.' },
  { level: 1, category: 'Фрукты', emoji: '🍌', text: 'Что из этого относится к фруктам?', answers: ['Банан', 'Чипсы', 'Майонез'], correct: 0, hint: 'Фрукт растёт на растении и обычно сладкий от природы.', info: 'Фрукты могут быть хорошим вариантом сладкого перекуса.' },

  { level: 2, category: 'Белки', emoji: '🥚', text: 'Для чего организму нужны белки?', answers: ['Для роста и восстановления', 'Чтобы заменить воду', 'Чтобы не есть овощи'], correct: 0, hint: 'Белки часто называют строительным материалом организма.', info: 'Белки помогают расти, поддерживать мышцы и восстанавливать силы.' },
  { level: 2, category: 'Крупы', emoji: '🌾', text: 'Какая еда может дать энергию надолго?', answers: ['Овсяная или гречневая каша', 'Леденцы', 'Сладкая газировка'], correct: 0, hint: 'Крупы часто едят на завтрак или гарнир.', info: 'Каши и крупы дают энергию и помогают дольше сохранять сытость.' },
  { level: 2, category: 'Сахар', emoji: '🥤', text: 'Почему сладкие напитки не стоит пить часто?', answers: ['В них может быть много сахара', 'Они всегда полезнее воды', 'Они заменяют суп'], correct: 0, hint: 'Посмотри на слово «сладкие».', info: 'Избыток сахара в напитках может вредить зубам и мешать здоровому рациону.' },
  { level: 2, category: 'Рыба', emoji: '🐟', text: 'К какой группе чаще относят рыбу?', answers: ['Источник белка', 'Сладость', 'Газированный напиток'], correct: 0, hint: 'Рыба помогает получать белок.', info: 'Рыба содержит белок и полезные жиры.' },
  { level: 2, category: 'Тарелка', emoji: '🍽️', text: 'Что делает обед более сбалансированным?', answers: ['Овощи, белок, гарнир и вода', 'Только соус', 'Только пирожное'], correct: 0, hint: 'На тарелке должны быть разные части.', info: 'Сбалансированная тарелка включает разные группы продуктов.' },
  { level: 2, category: 'Зубы', emoji: '🦷', text: 'Что полезно сделать после сладкого?', answers: ['Прополоскать рот водой', 'Сразу съесть ещё конфет', 'Не пить воду весь день'], correct: 0, hint: 'Вода помогает убрать часть сахара с зубов.', info: 'Вода помогает смыть часть сахара, а регулярная чистка зубов особенно важна.' },
  { level: 2, category: 'Экран', emoji: '📱', text: 'Почему лучше не есть перед экраном слишком часто?', answers: ['Можно не заметить, что уже наелся', 'Еда становится полезнее', 'Так не нужна вода'], correct: 0, hint: 'Экран отвлекает внимание.', info: 'Когда человек отвлекается, он хуже замечает чувство сытости.' },
  { level: 2, category: 'Перекус', emoji: '🥪', text: 'Какой школьный перекус выглядит более удачно?', answers: ['Бутерброд с сыром и яблоко', 'Только конфеты', 'Только газировка'], correct: 0, hint: 'Хорошо, если есть и энергия, и польза.', info: 'Сочетание обычной еды и фрукта помогает получить силы без лишнего сахара.' },
  { level: 2, category: 'Соль', emoji: '🍟', text: 'Почему чипсы лучше есть редко?', answers: ['В них часто много соли и жира', 'Они заменяют овощи', 'Они всегда нужны после спорта'], correct: 0, hint: 'Подумай о соли и жареной еде.', info: 'Чипсы и похожие продукты часто содержат много соли и жира, поэтому это не ежедневная еда.' },
  { level: 2, category: 'Новые продукты', emoji: '🥬', text: 'Как лучше пробовать новый овощ?', answers: ['Маленькой порцией и без давления', 'Сразу огромную тарелку', 'Никогда не пробовать'], correct: 0, hint: 'Новые вкусы требуют времени.', info: 'Новые продукты легче принимать постепенно и в спокойной обстановке.' },

  { level: 3, category: 'Баланс', emoji: '⚖️', text: 'Что означает баланс в питании?', answers: ['Разумное сочетание разных продуктов', 'Питание только одним продуктом', 'Полный отказ от любимых блюд'], correct: 0, hint: 'Баланс — это не строгий запрет.', info: 'Баланс — это разнообразие, режим и умеренность.' },
  { level: 3, category: 'Полезные жиры', emoji: '🥑', text: 'Где есть более полезные жиры?', answers: ['Рыба, орехи, растительные масла', 'Картофель фри каждый день', 'Кремовые сладости вместо еды'], correct: 0, hint: 'Подумай о рыбе и орехах.', info: 'Полезные жиры есть в рыбе, орехах, семенах и растительных маслах.' },
  { level: 3, category: 'Состав', emoji: '🛒', text: 'Что полезно сделать перед покупкой сладкого напитка?', answers: ['Посмотреть количество сахара', 'Выбрать самую яркую упаковку', 'Взять самый большой объём'], correct: 0, hint: 'Упаковка может быть красивой, но важен состав.', info: 'Умение читать состав помогает делать более осознанный выбор.' },
  { level: 3, category: 'Цвета', emoji: '🌈', text: 'Зачем есть овощи и фрукты разных цветов?', answers: ['В них могут быть разные полезные вещества', 'Только для красивого фото', 'Чтобы не пить воду'], correct: 0, hint: 'Разные цвета — это разнообразие.', info: 'Разные цвета помогают сделать рацион разнообразнее.' },
  { level: 3, category: 'Фастфуд', emoji: '🍔', text: 'Почему фастфуд лучше ограничивать?', answers: ['Там часто много соли, жира и калорий', 'Он всегда заменяет домашнюю еду', 'Он делает овощи ненужными'], correct: 0, hint: 'Слово «часто» здесь важное.', info: 'Иногда фастфуд допустим, но он не должен быть основой питания.' },
  { level: 3, category: 'Учёба', emoji: '🧠', text: 'Почему завтрак может помочь на уроках?', answers: ['Организм получает энергию для внимания', 'Завтрак заменяет сон', 'После завтрака не нужна вода'], correct: 0, hint: 'Мозгу тоже нужна энергия.', info: 'После нормального завтрака легче сосредоточиться и не отвлекаться на голод.' },
  { level: 3, category: 'Привычки', emoji: '🌱', text: 'Как лучше менять пищевые привычки?', answers: ['Постепенно, маленькими шагами', 'Сразу всё запретить', 'Ничего не менять никогда'], correct: 0, hint: 'Маленькие шаги легче удержать.', info: 'Привычки формируются постепенно: вода вместо газировки, фрукт вместо конфеты, нормальный завтрак.' },
  { level: 3, category: 'Сытость', emoji: '🙂', text: 'Что помогает понять, что ты уже наелся?', answers: ['Есть спокойно и не спешить', 'Есть перед видео без остановки', 'Всегда доедать через силу'], correct: 0, hint: 'Организм подаёт сигналы, если его слушать.', info: 'Когда человек ест спокойно, ему легче заметить сытость.' },
  { level: 3, category: 'Планирование', emoji: '🎒', text: 'Что поможет не покупать случайные сладости после школы?', answers: ['Взять полезный перекус с собой', 'Идти голодным в магазин', 'Не пить воду весь день'], correct: 0, hint: 'Если перекус уже есть, выбирать проще.', info: 'Заранее подготовленный перекус помогает сделать более спокойный выбор.' },
  { level: 3, category: 'Энергия', emoji: '🔋', text: 'Почему режим питания важен?', answers: ['Он помогает равномерно получать энергию', 'Он нужен только взрослым', 'Он заменяет сон'], correct: 0, hint: 'Организму удобнее, когда энергия поступает регулярно.', info: 'Регулярное питание помогает избегать сильного голода и переедания.' }
];

const ARTICLES = [
  { letter: 'А', title: 'Аппетит и активность', icon: '🏃‍♀️', text: 'Аппетит помогает понять, что организму нужна энергия. После прогулки или игры полезный перекус помогает восстановить силы.', facts: ['Ешь спокойно и не спеши.', 'После активности организму нужна энергия.', 'Хороший перекус: фрукт, йогурт или бутерброд с сыром.'] },
  { letter: 'Б', title: 'Белки — материал для роста', icon: '🥚', text: 'Белки нужны для роста, мышц и восстановления. Они есть в яйцах, рыбе, мясе, твороге, фасоли и чечевице.', facts: ['Белок помогает мышцам.', 'Творог, яйца и рыба — источники белка.', 'Бобовые тоже содержат белок.'] },
  { letter: 'В', title: 'Витамины в еде', icon: '🍊', text: 'Витамины помогают организму работать правильно. Лучше получать их из разнообразной еды: овощей, фруктов, молочных продуктов и круп.', facts: ['Морковь полезна для зрения.', 'Ягоды и цитрусовые богаты витамином C.', 'Разнообразие важнее однообразия.'] },
  { letter: 'Г', title: 'Газировка и сахар', icon: '🥤', text: 'Сладкая газировка часто содержит много сахара. Для ежедневного питья лучше выбирать воду.', facts: ['Газировку лучше пить редко.', 'Вода — напиток на каждый день.', 'Сладкие напитки не заменяют еду.'] },
  { letter: 'Д', title: 'Дневной режим', icon: '⏰', text: 'Режим питания помогает получать энергию равномерно. Если пропустить еду, может появиться сильный голод и усталость.', facts: ['Завтрак помогает учиться.', 'Перекус может быть полезным.', 'Перед сном лучше не переедать.'] },
  { letter: 'Ж', title: 'Жиры бывают разными', icon: '🥑', text: 'Жиры нужны организму, но важно выбирать источники. Полезные жиры есть в рыбе, орехах и растительных маслах.', facts: ['Жиры помогают усваивать некоторые витамины.', 'Рыба и орехи — хорошие источники.', 'Чипсы лучше есть редко.'] },
  { letter: 'З', title: 'Завтрак — старт дня', icon: '🥣', text: 'Завтрак помогает проснуться и получить энергию. Хороший вариант: каша, яйцо, творог, фрукт или йогурт.', facts: ['Каша с фруктами — хороший завтрак.', 'Конфеты не заменяют завтрак.', 'После завтрака легче сосредоточиться.'] },
  { letter: 'К', title: 'Кальций для костей', icon: '🥛', text: 'Кальций нужен костям и зубам. Он есть в молоке, твороге, сыре, йогурте и некоторых видах рыбы.', facts: ['Кальций важен в период роста.', 'Молочные продукты — известный источник.', 'Движение тоже укрепляет организм.'] },
  { letter: 'О', title: 'Овощи и фрукты', icon: '🥦', text: 'Овощи и фрукты дают витамины, минералы и клетчатку. Чем ярче тарелка, тем интереснее рацион.', facts: ['Овощи можно добавлять к обеду.', 'Фрукты лучше частых конфет.', 'Разные цвета — это разнообразие.'] },
  { letter: 'П', title: 'Пищевые привычки', icon: '🌱', text: 'Привычки формируются постепенно. Маленькие полезные решения каждый день дают большой результат.', facts: ['Пей воду чаще газировки.', 'Не ешь перед экраном слишком часто.', 'Пробуй новое маленькими порциями.'] },
  { letter: 'С', title: 'Сладости', icon: '🍬', text: 'Сладости могут быть угощением, но не должны заменять обычную еду. Лучше есть их иногда.', facts: ['Конфеты не заменяют обед.', 'После сладкого полезна вода.', 'Фрукты — хороший сладкий перекус.'] },
  { letter: 'Ф', title: 'Фастфуд', icon: '🍔', text: 'Фастфуд часто содержит много соли и жира. Иногда можно, но основой питания должны быть обычные блюда.', facts: ['Фастфуд не на каждый день.', 'Картофель фри часто солёный.', 'Домашний обед даёт силы надолго.'] }
];


ARTICLES.push(
  { letter: 'М', title: 'Мера в еде', icon: '🤲', text: 'Мера означает, что даже любимую еду лучше есть спокойно и в подходящем количестве. Организм любит заботу, а не спешку.', facts: ['Не обязательно доедать через силу.', 'Лучше есть спокойно.', 'Сладости — иногда, а не вместо еды.'] },
  { letter: 'Н', title: 'Напитки без лишнего сахара', icon: '💧', text: 'Для ежедневного питья лучше всего подходит вода. Компоты и чай могут быть полезнее, если в них мало сахара.', facts: ['Вода помогает утолить жажду.', 'Сладкие напитки лучше пить редко.', 'После активной игры особенно нужна вода.'] },
  { letter: 'Р', title: 'Разноцветная тарелка', icon: '🌈', text: 'Разные цвета овощей и фруктов делают питание интереснее. Цветная тарелка помогает ребёнку пробовать больше полезных продуктов.', facts: ['Зелёные овощи можно добавить к обеду.', 'Оранжевые продукты часто яркие и сладкие.', 'Разные цвета — это разнообразие.'] },
  { letter: 'Т', title: 'Тарелка обеда', icon: '🍽️', text: 'Хороший обед обычно состоит из овощей, источника белка, гарнира и напитка. Так легче получить энергию и пользу.', facts: ['Белок помогает росту.', 'Гарнир даёт энергию.', 'Овощи делают обед полезнее.'] },
  { letter: 'Я', title: 'Я выбираю осознанно', icon: '🧠', text: 'Осознанный выбор — это когда ребёнок понимает, почему выбирает воду, завтрак или полезный перекус. Так знания превращаются в привычки.', facts: ['Можно сравнивать продукты.', 'Полезная привычка начинается с маленького шага.', 'Ошибки в игре помогают учиться.'] }
);

const FOOD_ITEMS = [
  { name: 'Огурец', icon: '🥒', type: 'vegetables' },
  { name: 'Морковь', icon: '🥕', type: 'vegetables' },
  { name: 'Брокколи', icon: '🥦', type: 'vegetables' },
  { name: 'Рыба', icon: '🐟', type: 'protein' },
  { name: 'Яйцо', icon: '🥚', type: 'protein' },
  { name: 'Творог', icon: '🥛', type: 'protein' },
  { name: 'Гречка', icon: '🍚', type: 'grain' },
  { name: 'Овсянка', icon: '🥣', type: 'grain' },
  { name: 'Хлеб цельнозерновой', icon: '🍞', type: 'grain' },
  { name: 'Вода', icon: '💧', type: 'drink' },
  { name: 'Несладкий чай', icon: '🍵', type: 'drink' },
  { name: 'Газировка', icon: '🥤', type: 'soda' },
  { name: 'Помидор', icon: '🍅', type: 'vegetables' },
  { name: 'Салат', icon: '🥗', type: 'vegetables' },
  { name: 'Курица', icon: '🍗', type: 'protein' },
  { name: 'Фасоль', icon: '🫘', type: 'protein' },
  { name: 'Картофель печёный', icon: '🥔', type: 'grain' },
  { name: 'Макароны из твёрдых сортов', icon: '🍝', type: 'grain' },
  { name: 'Морс без лишнего сахара', icon: '🧃', type: 'drink' },
  { name: 'Сладкий коктейль', icon: '🧋', type: 'soda' }
];

const BADGES = [
  { id: 'first_game', icon: '🎮', title: 'Первый старт', test: p => p.gamesPlayed >= 1 },
  { id: 'three_games', icon: '🚀', title: 'Три миссии', test: p => p.gamesPlayed >= 3 },
  { id: 'ten_correct', icon: '🧠', title: '10 верных ответов', test: p => p.totalCorrect >= 10 },
  { id: 'fifty_correct', icon: '🏆', title: '50 верных ответов', test: p => p.totalCorrect >= 50 },
  { id: 'excellent', icon: '🌟', title: 'Отличный результат', test: p => p.bestPercent >= 85 },
  { id: 'perfect', icon: '💎', title: 'Без ошибок', test: p => p.perfectGames >= 1 },
  { id: 'reader', icon: '📚', title: 'Читатель азбуки', test: p => getReadArticles().length >= 3 },
  { id: 'mission', icon: '✅', title: 'Миссия дня', test: () => getMissionCompletion().percent === 100 }
];

const STORAGE_KEYS = {
  playerName: 'superPlatePlayerName',
  avatar: 'superPlateAvatar',
  progress: 'superPlateProgress',
  readArticles: 'superPlateReadArticles',
  teacherTasks: 'superPlateTeacherTasks',
  teacherResults: 'superPlateTeacherResults',
  mission: 'superPlateMission',
  sound: 'superPlateSound'
};

const TEACHER_PASSWORD = 'teacher123';
const LETTERS = ['А', 'Б', 'В', 'Г'];

let selectedLevel = 'all';
let gameQuestions = [];
let currentIndex = 0;
let score = 0;
let correctCount = 0;
let streak = 0;
let locked = false;
let currentArticleIndex = null;
let selectedPlate = { vegetables: 0, protein: 0, grain: 0, drink: 0, soda: 0 };
let firebaseTasks = [];
let isTeacherLoggedIn = false;
let soundEnabled = true;
let audioContext = null;
let lastCertificateData = null;

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : cloneFallback(fallback);
  } catch (error) {
    console.warn('Ошибка чтения localStorage:', key, error);
    return cloneFallback(fallback);
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn('Ошибка записи localStorage:', key, error);
    notify('Не удалось сохранить данные в браузере.', 'error');
  }
}

function cloneFallback(value) {
  return typeof value === 'function' ? value() : JSON.parse(JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function notify(message, type = 'info') {
  const root = document.getElementById('toastRoot');
  if (!root) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  root.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
  }, 2600);
  setTimeout(() => toast.remove(), 3150);
}



function showConfirm({ title = 'Подтвердите действие', text = 'Это действие нельзя отменить.', icon = '⚠️', confirmText = 'Да, выполнить', cancelText = 'Отмена' } = {}) {
  return new Promise(resolve => {
    const root = document.getElementById('modalRoot');
    const titleEl = document.getElementById('modalTitle');
    const textEl = document.getElementById('modalText');
    const iconEl = document.getElementById('modalIcon');
    const confirmButton = document.getElementById('modalConfirmButton');
    const cancelButton = document.getElementById('modalCancelButton');
    if (!root || !titleEl || !textEl || !confirmButton || !cancelButton) {
      resolve(window.confirm(text));
      return;
    }
    titleEl.textContent = title;
    textEl.textContent = text;
    iconEl.textContent = icon;
    confirmButton.textContent = confirmText;
    cancelButton.textContent = cancelText;
    root.classList.remove('hidden');
    const finish = value => {
      root.classList.add('hidden');
      confirmButton.onclick = null;
      cancelButton.onclick = null;
      root.onclick = null;
      document.onkeydown = null;
      resolve(value);
    };
    confirmButton.onclick = () => finish(true);
    cancelButton.onclick = () => finish(false);
    root.onclick = event => { if (event.target === root) finish(false); };
    document.onkeydown = event => { if (event.key === 'Escape') finish(false); };
    confirmButton.focus();
  });
}

function buildDemoTeacherResults() {
  const names = ['Алина', 'Максим', 'София', 'Тимур', 'Ева', 'Данил', 'Полина'];
  const levels = ['Уровень 1 — Юный помощник', 'Уровень 2 — Знаток тарелки', 'Уровень 3 — Эксперт выбора', 'Большой квест'];
  return names.map((name, index) => {
    const total = index % 3 === 0 ? 15 : 10;
    const correct = [9, 8, 10, 12, 7, 9, 14][index];
    const percent = Math.round((correct / total) * 100);
    const stars = percent >= 85 ? 3 : percent >= 60 ? 2 : percent >= 35 ? 1 : 0;
    const date = new Date(Date.now() - (index + 1) * 86400000).toLocaleString('ru-RU');
    return { name, level: levels[index % levels.length], score: correct * 10 + Math.max(0, correct - 2) * 2, correct, total, percent, stars, date, demo: true };
  });
}

function playTone(freq = 660, duration = 0.08, type = 'sine', volume = 0.045) {
  if (!soundEnabled) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.value = freq;
    gain.gain.value = volume;
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    oscillator.stop(audioContext.currentTime + duration);
  } catch (error) {
    console.warn('Звук недоступен:', error);
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  localStorage.setItem(STORAGE_KEYS.sound, soundEnabled ? 'on' : 'off');
  updateSoundButton();
  notify(soundEnabled ? 'Звук включён.' : 'Звук выключен.', 'info');
  if (soundEnabled) playTone(740, 0.08, 'triangle');
}

function updateSoundButton() {
  const button = document.getElementById('soundButton');
  if (button) button.textContent = soundEnabled ? '🔈 Звук' : '🔇 Тихо';
}

function toggleMobileMenu() {
  document.getElementById('mainNav')?.classList.toggle('open');
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.main-nav button').forEach(button => button.classList.remove('active'));
  const labels = {
    screenWelcome: 'Главная',
    screenHome: 'Главная',
    screenLevels: 'Игра',
    screenTheory: 'Теория',
    screenAlphabet: 'Азбука',
    screenProgress: 'Прогресс',
    screenTeacher: 'Учителю'
  };
  const currentLabel = labels[screenId];
  if (currentLabel) {
    document.querySelectorAll('.main-nav button').forEach(button => {
      if (button.textContent.trim() === currentLabel) button.classList.add('active');
    });
  }

  document.getElementById('mainNav')?.classList.remove('open');
  if (screenId === 'screenProgress') renderProgress();
  if (screenId === 'screenAlphabet') renderAlphabet();
  if (screenId === 'screenPlate') renderFoodBank();
  if (screenId === 'screenHome') renderMission();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updatePlayerProfile() {
  const name = localStorage.getItem(STORAGE_KEYS.playerName) || 'Гость';
  const avatar = localStorage.getItem(STORAGE_KEYS.avatar) || '🧒';
  document.getElementById('headerPlayerName').textContent = name;
  document.getElementById('headerAvatar').textContent = avatar;
  const input = document.getElementById('playerNameInput');
  if (input && name !== 'Гость') input.value = name;
  document.getElementById('certificateName')?.replaceChildren(document.createTextNode(name));
  document.querySelectorAll('.avatar-picker button').forEach(button => {
    button.classList.toggle('selected', button.textContent.trim() === avatar);
  });
  const mascotPhrase = document.getElementById('mascotPhrase');
  if (mascotPhrase) mascotPhrase.textContent = name === 'Гость'
    ? 'Введи имя, выбери аватар и начни первую миссию.'
    : `${name}, выбери миссию или начни игру. Я буду подсказывать!`;
}

function savePlayerName() {
  const input = document.getElementById('playerNameInput');
  const name = (input?.value || '').trim();
  if (!name) {
    notify('Напиши имя игрока, чтобы сохранить профиль.', 'error');
    return;
  }
  localStorage.setItem(STORAGE_KEYS.playerName, name.slice(0, 20));
  updatePlayerProfile();
  playTone(780, 0.09, 'triangle');
  notify('Имя сохранено. Можно начинать!', 'success');
}

function chooseAvatar(avatar) {
  localStorage.setItem(STORAGE_KEYS.avatar, avatar);
  updatePlayerProfile();
  playTone(620, 0.07, 'triangle');
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getMissionData() {
  const data = readJSON(STORAGE_KEYS.mission, {});
  const key = todayKey();
  if (!data[key]) {
    data[key] = { water: false, fruit: false, move: false, breakfast: false };
    writeJSON(STORAGE_KEYS.mission, data);
  }
  return data;
}

function getTodayMission() {
  const data = getMissionData();
  return data[todayKey()];
}

function saveTodayMission(mission) {
  const data = getMissionData();
  data[todayKey()] = mission;
  writeJSON(STORAGE_KEYS.mission, data);
}

function getMissionCompletion() {
  const mission = getTodayMission();
  const total = Object.keys(mission).length;
  const done = Object.values(mission).filter(Boolean).length;
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
}

function renderMission() {
  const list = document.getElementById('missionList');
  if (!list) return;
  const mission = getTodayMission();
  const items = [
    { key: 'water', icon: '💧', title: 'Выпить воды', text: 'Выбери воду вместо сладкого напитка.' },
    { key: 'fruit', icon: '🍎', title: 'Добавить фрукт или овощ', text: 'Сделай тарелку ярче.' },
    { key: 'move', icon: '🏃', title: 'Подвигаться', text: 'Прогулка, зарядка или активная игра.' },
    { key: 'breakfast', icon: '🥣', title: 'Не забыть завтрак', text: 'Начни день с полезной еды.' }
  ];
  list.innerHTML = items.map(item => `
    <button class="mission-item ${mission[item.key] ? 'done' : ''}" onclick="toggleMission('${item.key}')">
      <span class="check">${mission[item.key] ? '✓' : item.icon}</span>
      <span><strong>${item.title}</strong><small>${item.text}</small></span>
    </button>
  `).join('');
  const completion = getMissionCompletion();
  document.getElementById('missionProgressText').textContent = `${completion.percent}%`;
  document.getElementById('missionProgressFill').style.width = `${completion.percent}%`;
  const dateLabel = document.getElementById('missionDateLabel');
  if (dateLabel) dateLabel.textContent = new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: 'long' });
}

function toggleMission(key) {
  const mission = getTodayMission();
  mission[key] = !mission[key];
  saveTodayMission(mission);
  renderMission();
  playTone(mission[key] ? 860 : 480, 0.08, 'triangle');
  if (getMissionCompletion().percent === 100) {
    updateBadges();
    notify('Миссия дня выполнена! Значок открыт.', 'success');
  }
}

function resetTodayMission() {
  saveTodayMission({ water: false, fruit: false, move: false, breakfast: false });
  renderMission();
  notify('Миссия обновлена.', 'info');
}

function defaultProgress() {
  return {
    bestScore: 0,
    bestPercent: 0,
    gamesPlayed: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    perfectGames: 0,
    badges: [],
    attempts: []
  };
}

function getProgress() {
  const progress = readJSON(STORAGE_KEYS.progress, defaultProgress);
  return { ...defaultProgress(), ...progress, badges: Array.isArray(progress.badges) ? progress.badges : [], attempts: Array.isArray(progress.attempts) ? progress.attempts : [] };
}

function saveProgress(progress) {
  writeJSON(STORAGE_KEYS.progress, progress);
}

function normalizeLevel(level) {
  if (level === 1 || level === '1' || level === 'easy') return 1;
  if (level === 2 || level === '2' || level === 'medium') return 2;
  if (level === 3 || level === '3' || level === 'hard') return 3;
  return 'all';
}

function getLevelTitle(level) {
  const normalized = normalizeLevel(level);
  if (normalized === 1) return 'Уровень 1';
  if (normalized === 2) return 'Уровень 2';
  if (normalized === 3) return 'Уровень 3';
  return 'Все уровни';
}

function normalizeQuestion(question, source = 'base') {
  const answers = Array.isArray(question.answers) ? question.answers.map(String).filter(Boolean) : ['Да', 'Нет'];
  const safeAnswers = answers.length >= 2 ? answers : ['Да', 'Нет'];
  let correct = Number(question.correct);
  if (!Number.isInteger(correct) || correct < 0 || correct >= safeAnswers.length) correct = 0;
  return {
    id: question.id || `${source}-${Date.now()}-${Math.random()}`,
    source,
    level: normalizeLevel(question.level),
    category: question.category || 'Здоровое питание',
    emoji: question.emoji || '🥗',
    text: question.text || question.question || 'Вопрос без текста',
    answers: safeAnswers,
    correct,
    hint: question.hint || 'Вспомни правило из теории.',
    info: question.info || 'Запомни это правило и попробуй ещё раз.'
  };
}

function getTeacherTasks() {
  return readJSON(STORAGE_KEYS.teacherTasks, []).map(item => normalizeQuestion(item, 'teacher'));
}

function saveTeacherTasks(tasks) {
  writeJSON(STORAGE_KEYS.teacherTasks, tasks);
}

function allQuestions() {
  const merged = [...QUESTIONS.map(q => normalizeQuestion(q)), ...getTeacherTasks(), ...firebaseTasks.map(q => normalizeQuestion(q, 'firebase'))];
  const seen = new Set();
  return merged.filter(question => {
    const key = `${question.level}|${question.text.trim().toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startGame(level = selectedLevel || 'all') {
  selectedLevel = level;
  const normalized = normalizeLevel(level);
  const pool = allQuestions().filter(q => normalized === 'all' ? true : q.level === normalized);
  const limit = normalized === 'all' ? 15 : 10;
  gameQuestions = shuffle(pool).slice(0, Math.min(limit, pool.length));
  if (!gameQuestions.length) {
    notify('Для этого уровня пока нет вопросов.', 'error');
    return;
  }
  currentIndex = 0;
  score = 0;
  correctCount = 0;
  streak = 0;
  locked = false;
  showScreen('screenGame');
  renderQuestion();
}

function renderQuestion() {
  const question = gameQuestions[currentIndex];
  locked = false;
  document.getElementById('gameLevelLabel').textContent = getLevelTitle(selectedLevel);
  document.getElementById('gameScoreLabel').textContent = score;
  document.getElementById('gameStreakLabel').textContent = streak;
  document.getElementById('gameQuestionCounter').textContent = `${currentIndex + 1}/${gameQuestions.length}`;
  document.getElementById('gameProgressFill').style.width = `${Math.round((currentIndex / gameQuestions.length) * 100)}%`;
  document.getElementById('questionCategory').textContent = question.category;
  document.getElementById('questionEmoji').textContent = question.emoji;
  document.getElementById('questionText').textContent = question.text;
  document.getElementById('questionHint').textContent = question.hint;
  document.getElementById('questionHint').classList.add('hidden');
  document.getElementById('feedbackBox').className = 'feedback-box hidden';
  document.getElementById('feedbackBox').innerHTML = '';
  document.getElementById('nextQuestionButton').classList.add('hidden');

  const answersBox = document.getElementById('answersBox');
  const shuffledAnswers = shuffle(question.answers.map((answer, originalIndex) => ({ answer, originalIndex })));
  answersBox.innerHTML = shuffledAnswers.map((item, index) => `
    <button class="answer-btn" data-index="${item.originalIndex}" onclick="checkAnswer(${item.originalIndex}, this)">
      <span class="letter">${LETTERS[index] || index + 1}</span>
      <span>${escapeHtml(item.answer)}</span>
    </button>
  `).join('');
}

function showQuestionHint() {
  document.getElementById('questionHint')?.classList.remove('hidden');
  playTone(600, 0.06, 'triangle');
}

function checkAnswer(answerIndex, button) {
  if (locked) return;
  locked = true;
  const question = gameQuestions[currentIndex];
  const isCorrect = Number(answerIndex) === question.correct;
  const answerButtons = [...document.querySelectorAll('.answer-btn')];
  answerButtons.forEach(btn => {
    const idx = Number(btn.dataset.index);
    btn.disabled = true;
    if (idx === question.correct) btn.classList.add('correct');
    if (btn === button && !isCorrect) btn.classList.add('wrong');
    if (idx !== question.correct && btn !== button) btn.classList.add('dimmed');
  });

  if (isCorrect) {
    streak += 1;
    correctCount += 1;
    const bonus = Math.min(streak - 1, 3) * 2;
    score += 10 + bonus;
    playTone(880, 0.12, 'triangle');
  } else {
    streak = 0;
    playTone(260, 0.14, 'sawtooth', 0.03);
  }

  document.getElementById('gameScoreLabel').textContent = score;
  document.getElementById('gameStreakLabel').textContent = streak;
  const feedback = document.getElementById('feedbackBox');
  feedback.className = `feedback-box ${isCorrect ? '' : 'error'}`;
  feedback.innerHTML = `
    <strong>${isCorrect ? 'Верно! 🌟' : 'Почти! Правильный ответ: ' + escapeHtml(question.answers[question.correct])}</strong>
    <p>${escapeHtml(question.info)}</p>
  `;
  document.getElementById('nextQuestionButton').classList.remove('hidden');
}

function nextQuestion() {
  currentIndex += 1;
  if (currentIndex >= gameQuestions.length) {
    finishGame();
  } else {
    renderQuestion();
  }
}

function finishGame() {
  document.getElementById('gameProgressFill').style.width = '100%';
  const percent = gameQuestions.length ? Math.round((correctCount / gameQuestions.length) * 100) : 0;
  const stars = percent >= 90 ? 3 : percent >= 65 ? 2 : percent >= 35 ? 1 : 0;
  const name = localStorage.getItem(STORAGE_KEYS.playerName) || 'Гость';
  const levelTitle = getLevelTitle(selectedLevel);
  const resultText = `${name}, ты набрал(а) ${score} баллов: ${correctCount} из ${gameQuestions.length} ответов верные (${percent}%).`;

  const progress = getProgress();
  progress.gamesPlayed += 1;
  progress.totalCorrect += correctCount;
  progress.totalQuestions += gameQuestions.length;
  progress.bestScore = Math.max(progress.bestScore, score);
  progress.bestPercent = Math.max(progress.bestPercent, percent);
  if (percent === 100) progress.perfectGames += 1;
  progress.attempts.unshift({
    date: new Date().toLocaleString('ru-RU'),
    level: levelTitle,
    score,
    correct: correctCount,
    total: gameQuestions.length,
    percent,
    stars
  });
  progress.attempts = progress.attempts.slice(0, 20);

  const oldBadges = new Set(progress.badges || []);
  saveProgress(progress);
  const newBadges = updateBadges(oldBadges);
  saveTeacherResult({ name, level: levelTitle, score, correct: correctCount, total: gameQuestions.length, percent, stars });

  document.getElementById('finishEmoji').textContent = stars === 3 ? '🏆' : stars === 2 ? '⭐' : stars === 1 ? '🙂' : '💪';
  document.getElementById('finishTitle').textContent = stars >= 2 ? 'Отличная миссия!' : 'Миссия пройдена!';
  document.getElementById('finishText').textContent = resultText;
  document.getElementById('starsBox').innerHTML = [1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'star-muted'}">⭐</span>`).join('');
  document.getElementById('newBadgesBox').innerHTML = newBadges.length
    ? newBadges.map(b => `<span class="badge-pill">${b.icon} ${escapeHtml(b.title)}</span>`).join('')
    : '<span class="badge-pill">🥗 Продолжай тренироваться</span>';
  const certificateDate = new Date().toLocaleDateString('ru-RU');
  lastCertificateData = { name, levelTitle, correct: correctCount, total: gameQuestions.length, percent, stars, score, date: certificateDate };
  document.getElementById('certificateName').textContent = name;
  document.getElementById('certificateResult').textContent = 'успешно прошёл обучающую игру по здоровому питанию';
  document.getElementById('certificateLevel').textContent = levelTitle;
  document.getElementById('certificateScore').textContent = `${correctCount}/${gameQuestions.length} (${percent}%)`;
  document.getElementById('certificateStars').textContent = `${stars} из 3`;
  document.getElementById('certificateDate').textContent = certificateDate;
  showScreen('screenFinish');
  playTone(stars >= 2 ? 980 : 620, 0.16, 'triangle');
}

function updateBadges(oldBadges = new Set()) {
  const progress = getProgress();
  const opened = new Set(progress.badges || []);
  const newlyOpened = [];
  BADGES.forEach(badge => {
    if (badge.test(progress) && !opened.has(badge.id)) {
      opened.add(badge.id);
      if (!oldBadges.has(badge.id)) newlyOpened.push(badge);
    }
  });
  progress.badges = [...opened];
  saveProgress(progress);
  return newlyOpened;
}

function saveTeacherResult(result) {
  const results = readJSON(STORAGE_KEYS.teacherResults, []);
  results.push({ ...result, date: new Date().toLocaleString('ru-RU') });
  writeJSON(STORAGE_KEYS.teacherResults, results);
}

function renderProgress() {
  updateBadges();
  const progress = getProgress();
  const avg = progress.totalQuestions ? Math.round((progress.totalCorrect / progress.totalQuestions) * 100) : 0;
  document.getElementById('bestScoreLabel').textContent = progress.bestScore;
  document.getElementById('gamesPlayedLabel').textContent = progress.gamesPlayed;
  document.getElementById('totalCorrectLabel').textContent = progress.totalCorrect;
  document.getElementById('avgPercentLabel').textContent = `${avg}%`;

  const badgesList = document.getElementById('badgesList');
  badgesList.innerHTML = BADGES.map(badge => {
    const isOpen = progress.badges.includes(badge.id);
    return `<div class="badge-card ${isOpen ? '' : 'locked'}"><span>${badge.icon}</span><strong>${isOpen ? badge.title : 'Пока закрыто'}</strong></div>`;
  }).join('');

  const attemptsBody = document.getElementById('attemptsBody');
  if (!progress.attempts.length) {
    attemptsBody.innerHTML = '<tr><td colspan="5" class="empty-row">Пока нет попыток. Начни игру, чтобы увидеть прогресс.</td></tr>';
    return;
  }
  attemptsBody.innerHTML = progress.attempts.map(item => `
    <tr><td>${escapeHtml(item.date)}</td><td>${escapeHtml(item.level)}</td><td>${item.score}</td><td>${item.correct}/${item.total}</td><td>${'⭐'.repeat(item.stars)}${'☆'.repeat(3 - item.stars)}</td></tr>
  `).join('');
}

async function resetProgress() {
  const ok = await showConfirm({
    title: 'Сбросить прогресс?',
    text: 'Будут удалены личные попытки, лучший результат и открытые значки этого ученика.',
    icon: '🧹',
    confirmText: 'Сбросить'
  });
  if (!ok) return;
  localStorage.removeItem(STORAGE_KEYS.progress);
  renderProgress();
  notify('Прогресс сброшен.', 'success');
}

function renderFoodBank() {
  const bank = document.getElementById('foodBank');
  if (!bank || bank.dataset.ready === 'true') return;
  bank.dataset.ready = 'true';
  bank.innerHTML = FOOD_ITEMS.map(item => `
    <button class="food-chip" onclick="addFoodToPlate('${item.type}')"><span>${item.icon}</span><strong>${escapeHtml(item.name)}</strong><small>${getFoodTypeLabel(item.type)}</small></button>
  `).join('');
  renderPlate();
}

function getFoodTypeLabel(type) {
  return ({ vegetables: 'овощи', protein: 'белок', grain: 'гарнир', drink: 'напиток', soda: 'сладкий напиток' })[type] || 'продукт';
}

function addFoodToPlate(type) {
  if (!(type in selectedPlate)) selectedPlate[type] = 0;
  selectedPlate[type] += 1;
  renderPlate();
  playTone(type === 'soda' ? 350 : 700, 0.06, 'triangle');
}

function renderPlate() {
  const mapping = {
    vegetables: 'plateVegetables',
    protein: 'plateProtein',
    grain: 'plateGrain',
    drink: 'plateDrink'
  };
  Object.entries(mapping).forEach(([key, id]) => {
    const el = document.getElementById(id);
    if (el) el.querySelector('strong').textContent = selectedPlate[key] || 0;
  });
}

function checkPlate() {
  const message = document.getElementById('plateMessage');
  const missing = [];
  if (!selectedPlate.vegetables) missing.push('овощи');
  if (!selectedPlate.protein) missing.push('белок');
  if (!selectedPlate.grain) missing.push('гарнир');
  if (!selectedPlate.drink) missing.push('воду или несладкий напиток');
  if (selectedPlate.soda) {
    message.textContent = 'Газировку лучше оставить для редкого случая. Для обычного обеда выбери воду.';
    message.style.background = '#fff1f1';
    message.style.color = '#9f3030';
    notify('Попробуй заменить газировку водой.', 'info');
    return;
  }
  if (missing.length) {
    message.textContent = `Почти готово! Не хватает: ${missing.join(', ')}.`;
    message.style.background = '#fff8df';
    message.style.color = '#7b5a16';
  } else {
    message.textContent = 'Отличная тарелка! Есть овощи, белок, гарнир и напиток.';
    message.style.background = '#e9f9eb';
    message.style.color = '#2c8d48';
    notify('Тарелка собрана правильно!', 'success');
    playTone(900, 0.14, 'triangle');
  }
}

function clearPlate() {
  selectedPlate = { vegetables: 0, protein: 0, grain: 0, drink: 0, soda: 0 };
  renderPlate();
  const message = document.getElementById('plateMessage');
  if (message) {
    message.textContent = 'Выбери продукты для обеда.';
    message.style.background = '';
    message.style.color = '';
  }
}

function getReadArticles() {
  return readJSON(STORAGE_KEYS.readArticles, []);
}

function saveReadArticles(letters) {
  writeJSON(STORAGE_KEYS.readArticles, letters);
}

function renderAlphabet() {
  const nav = document.getElementById('alphabetNav');
  if (!nav) return;
  const read = getReadArticles();
  nav.innerHTML = ARTICLES.map((article, index) => `
    <button class="${read.includes(article.letter) ? 'read' : ''} ${currentArticleIndex === index ? 'active' : ''}" onclick="openArticle(${index})">${article.letter}</button>
  `).join('');
}

function updateAlphabetNavState() {
  const read = getReadArticles();
  document.querySelectorAll('#alphabetNav button').forEach((button, index) => {
    const article = ARTICLES[index];
    button.classList.toggle('read', read.includes(article.letter));
    button.classList.toggle('active', currentArticleIndex === index);
  });
}

function openArticle(index, shouldTone = true) {
  currentArticleIndex = index;
  const article = ARTICLES[index];
  const read = getReadArticles();
  const box = document.getElementById('articleBox');
  if (!article || !box) return;
  box.innerHTML = `
    <div class="article-head">
      <span class="article-icon">${article.icon}</span>
      <div><small>Буква ${article.letter} ${read.includes(article.letter) ? '· прочитано' : ''}</small><h3>${escapeHtml(article.title)}</h3></div>
    </div>
    <p>${escapeHtml(article.text)}</p>
    <ul class="article-facts">${article.facts.map(fact => `<li>✅ ${escapeHtml(fact)}</li>`).join('')}</ul>
  `;
  updateAlphabetNavState();
  if (shouldTone) playTone(620, 0.06, 'triangle');
}

function markArticleRead() {
  if (currentArticleIndex === null) {
    notify('Сначала выбери статью.', 'info');
    return;
  }
  const article = ARTICLES[currentArticleIndex];
  const read = getReadArticles();
  if (!read.includes(article.letter)) {
    read.push(article.letter);
    saveReadArticles(read);
    updateBadges();
    notify('Статья отмечена как прочитанная.', 'success');
  } else {
    notify('Эта статья уже отмечена.', 'info');
  }
  openArticle(currentArticleIndex, false);
}

function showReadArticles() {
  const read = getReadArticles();
  notify(read.length ? `Прочитано: ${read.join(', ')}` : 'Пока нет прочитанных статей.', 'info');
}

function openTeacherPanel() {
  showScreen('screenTeacher');
  updateTeacherAccessView();
  if (isTeacherLoggedIn) renderTeacherPanel();
}

function loginTeacher() {
  const input = document.getElementById('teacherPasswordInput');
  if ((input?.value || '') === TEACHER_PASSWORD) {
    isTeacherLoggedIn = true;
    input.value = '';
    updateTeacherAccessView();
    renderTeacherPanel();
    notify('Вход выполнен.', 'success');
  } else {
    notify('Неверный пароль. Проверьте данные в инструкции по запуску.', 'error');
  }
}

function updateTeacherAccessView() {
  document.getElementById('teacherLoginBox')?.classList.toggle('hidden', isTeacherLoggedIn);
  document.getElementById('teacherContent')?.classList.toggle('hidden', !isTeacherLoggedIn);
}

async function addTeacherTask() {
  if (!isTeacherLoggedIn) {
    notify('Сначала войдите в кабинет учителя.', 'error');
    return;
  }
  const level = Number(document.getElementById('taskLevel').value);
  const answers = [
    document.getElementById('taskAnswer1').value.trim(),
    document.getElementById('taskAnswer2').value.trim(),
    document.getElementById('taskAnswer3').value.trim()
  ].filter(Boolean);
  const correct = Number(document.getElementById('taskCorrect').value);
  const text = document.getElementById('taskText').value.trim();
  if (!text || answers.length < 2) {
    notify('Заполните вопрос и минимум два ответа.', 'error');
    return;
  }
  if (correct >= answers.length) {
    notify('Выбран правильный ответ, но такое поле ответа пустое.', 'error');
    return;
  }
  const task = normalizeQuestion({
    id: 'teacher-' + Date.now(),
    level,
    category: 'Вопрос учителя',
    emoji: document.getElementById('taskEmoji').value.trim() || '🥗',
    text,
    answers,
    correct,
    hint: 'Вспомни правило из урока.',
    info: document.getElementById('taskInfo').value.trim() || 'Учитель добавил это пояснение для закрепления материала.'
  }, 'teacher');

  const tasks = getTeacherTasks();
  tasks.push(task);
  saveTeacherTasks(tasks);

  let firebaseSaved = false;
  try {
    if (window.firebaseApp?.db && window.firebaseApp?.addDoc) {
      await window.firebaseApp.addDoc(window.firebaseApp.collection(window.firebaseApp.db, 'tasks'), {
        level: task.level,
        category: task.category,
        emoji: task.emoji,
        text: task.text,
        answers: task.answers,
        correct: task.correct,
        hint: task.hint,
        info: task.info,
        createdAt: new Date().toISOString()
      });
      firebaseSaved = true;
    }
  } catch (error) {
    console.warn('Firebase недоступен, вопрос сохранён локально:', error);
  }

  ['taskText', 'taskAnswer1', 'taskAnswer2', 'taskAnswer3', 'taskInfo'].forEach(id => { document.getElementById(id).value = ''; });
  document.getElementById('taskEmoji').value = '🥗';
  renderTeacherPanel();
  notify(firebaseSaved ? 'Вопрос сохранён локально и в Firebase.' : 'Вопрос сохранён локально.', 'success');
}

function renderTeacherPanel() {
  if (!isTeacherLoggedIn) return;
  const results = readJSON(STORAGE_KEYS.teacherResults, []);
  const tasks = getTeacherTasks();
  const avgPercent = results.length ? Math.round(results.reduce((sum, item) => sum + Number(item.percent || 0), 0) / results.length) : 0;
  const bestScore = results.length ? Math.max(...results.map(item => Number(item.score || 0))) : 0;

  document.getElementById('teacherTotalGames').textContent = results.length;
  document.getElementById('teacherBestScore').textContent = bestScore;
  document.getElementById('teacherAvgPercent').textContent = `${avgPercent}%`;
  document.getElementById('teacherTasksCount').textContent = tasks.length;
  const status = document.getElementById('teacherStorageStatus');
  if (status) status.textContent = `Режим: ${window.firebaseApp?.db ? 'локально + Firebase' : 'автономный локальный демо-режим'}. Встроенных вопросов: ${QUESTIONS.length}. Вопросов учителя: ${tasks.length}.`;

  const body = document.getElementById('teacherResultsBody');
  if (body) {
    body.innerHTML = results.length ? results.slice().reverse().map((item, index) => `
      <tr><td>${index + 1}</td><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.level)}</td><td>${item.score}</td><td>${item.correct}/${item.total}</td><td>${item.percent}%</td><td>${escapeHtml(item.date)}</td></tr>
    `).join('') : '<tr><td colspan="7" class="empty-row">Пока нет результатов. Пройдите игру один раз.</td></tr>';
  }

  const taskList = document.getElementById('teacherTasksList');
  if (taskList) {
    taskList.innerHTML = tasks.length ? tasks.map((task, index) => `
      <div class="teacher-task-item">
        <div><strong>${task.emoji} ${escapeHtml(task.text)}</strong><small>${getLevelTitle(task.level)} · правильный ответ: ${escapeHtml(task.answers[task.correct])}</small></div>
        <button class="danger-btn" onclick="deleteTeacherTask(${index})">Удалить</button>
      </div>
    `).join('') : '<div class="teacher-task-item"><div><strong>Локальных вопросов пока нет</strong><small>Добавьте вопрос через форму выше.</small></div></div>';
  }
}

async function deleteTeacherTask(index) {
  const ok = await showConfirm({
    title: 'Удалить вопрос?',
    text: 'Вопрос будет удалён из локального хранилища браузера.',
    icon: '🗑️',
    confirmText: 'Удалить'
  });
  if (!ok) return;
  const tasks = getTeacherTasks();
  tasks.splice(index, 1);
  saveTeacherTasks(tasks);
  renderTeacherPanel();
  notify('Вопрос удалён из локального хранилища.', 'success');
}

function exportTeacherCSV() {
  const results = readJSON(STORAGE_KEYS.teacherResults, []);
  if (!results.length) {
    notify('Нет данных для экспорта.', 'info');
    return;
  }
  const rows = [['Ученик', 'Уровень', 'Счёт', 'Верно', 'Всего', 'Процент', 'Звёзды', 'Дата']];
  results.forEach(item => rows.push([item.name, item.level, item.score, item.correct, item.total, `${item.percent}%`, item.stars, item.date]));
  const csv = rows.map(row => row.map(cell => `"${String(cell).replaceAll('"', '""')}"`).join(';')).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'super_plate_results.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  notify('CSV-файл сформирован.', 'success');
}

function printTeacherReport() {
  window.print();
}

async function clearTeacherResults() {
  const ok = await showConfirm({
    title: 'Очистить результаты?',
    text: 'Все результаты учеников будут удалены из локального хранилища. Это действие нельзя отменить.',
    icon: '⚠️',
    confirmText: 'Очистить'
  });
  if (!ok) return;
  localStorage.removeItem(STORAGE_KEYS.teacherResults);
  renderTeacherPanel();
  notify('Результаты очищены.', 'success');
}

function loadDemoTeacherResults() {
  if (!isTeacherLoggedIn) {
    notify('Сначала войдите в кабинет учителя.', 'error');
    return;
  }
  const current = readJSON(STORAGE_KEYS.teacherResults, []);
  const withoutOldDemo = current.filter(item => !item.demo);
  writeJSON(STORAGE_KEYS.teacherResults, [...withoutOldDemo, ...buildDemoTeacherResults()]);
  renderTeacherPanel();
  notify('Демо-результаты загружены. Кабинет готов к показу.', 'success');
}

function downloadCertificate() {
  const name = localStorage.getItem(STORAGE_KEYS.playerName) || 'Гость';
  const percent = gameQuestions.length ? Math.round((correctCount / gameQuestions.length) * 100) : 0;
  const text = [
    'СЕРТИФИКАТ УЧАСТНИКА',
    'Проект: Супер-тарелка — игра о здоровом питании',
    `Ученик: ${name}`,
    `Уровень: ${getLevelTitle(selectedLevel)}`,
    `Результат: ${correctCount}/${gameQuestions.length} верных ответов (${percent}%)`,
    `Баллы: ${score}`,
    `Дата: ${new Date().toLocaleString('ru-RU')}`
  ].join('\n');
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'super_plate_certificate.txt';
  document.body.appendChild(link);
  link.click();
  link.remove();
  notify('Результат скачан.', 'success');
}

async function loadTasksFromFirebase() {
  if (!window.firebaseApp?.db || !window.firebaseApp?.collection || !window.firebaseApp?.getDocs) return [];
  try {
    const snapshot = await window.firebaseApp.getDocs(window.firebaseApp.collection(window.firebaseApp.db, 'tasks'));
    return snapshot.docs.map(doc => normalizeQuestion({ id: doc.id, ...doc.data() }, 'firebase'));
  } catch (error) {
    console.warn('Firebase не загрузил задания:', error);
    return [];
  }
}

function initEnterHandlers() {
  document.getElementById('playerNameInput')?.addEventListener('keydown', event => {
    if (event.key === 'Enter') savePlayerName();
  });
  document.getElementById('teacherPasswordInput')?.addEventListener('keydown', event => {
    if (event.key === 'Enter') loginTeacher();
  });
}

window.addEventListener('load', async () => {
  soundEnabled = localStorage.getItem(STORAGE_KEYS.sound) !== 'off';
  updateSoundButton();
  updatePlayerProfile();
  renderMission();
  renderAlphabet();
  renderFoodBank();
  initEnterHandlers();
  setTimeout(async () => {
    firebaseTasks = await loadTasksFromFirebase();
  }, 600);
});

window.showScreen = showScreen;
window.toggleMobileMenu = toggleMobileMenu;
window.toggleSound = toggleSound;
window.savePlayerName = savePlayerName;
window.chooseAvatar = chooseAvatar;
window.toggleMission = toggleMission;
window.resetTodayMission = resetTodayMission;
window.startGame = startGame;
window.showQuestionHint = showQuestionHint;
window.checkAnswer = checkAnswer;
window.nextQuestion = nextQuestion;
window.downloadCertificate = downloadCertificate;
window.addFoodToPlate = addFoodToPlate;
window.checkPlate = checkPlate;
window.clearPlate = clearPlate;
window.openArticle = openArticle;
window.markArticleRead = markArticleRead;
window.showReadArticles = showReadArticles;
window.openTeacherPanel = openTeacherPanel;
window.loginTeacher = loginTeacher;
window.addTeacherTask = addTeacherTask;
window.renderTeacherPanel = renderTeacherPanel;
window.deleteTeacherTask = deleteTeacherTask;
window.exportTeacherCSV = exportTeacherCSV;
window.printTeacherReport = printTeacherReport;
window.clearTeacherResults = clearTeacherResults;
window.loadDemoTeacherResults = loadDemoTeacherResults;
window.resetProgress = resetProgress;
