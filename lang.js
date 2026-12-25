/* RU/EN interface. Project metadata and game files are never altered. */
(() => {
  const translations = {
    "Обо мне":"About me","Обо мне (английский)":"About me (English)","Разрабатываю игры на Unity и C#. Здесь собираю свои игровые проекты и браузерные WebGL-сборки.":"I develop games with Unity and C#. Here I collect my game projects and browser-based WebGL builds.",
    "Настройки статистики":"Analytics preferences","Разрешить анонимную статистику посещений и времени игры через Umami? Это необязательно.":"Allow anonymous visit and game-time analytics via Umami? This is optional.","Разрешить":"Allow","Не разрешать":"Decline",
    "Онлайн-статистика":"Online statistics","Онлайн-статистика (Umami)":"Online analytics (Umami)","Включить онлайн-статистику":"Enable online analytics","Получить отчёт":"Get report","Период":"Period","30 дней":"30 days","Посетители":"Visitors","Просмотры":"Page views","Визиты":"Visits","Успешные запуски":"Successful launches","Минуты в видимой вкладке":"Visible-tab minutes",
    "Umami Cloud. Только посетители, разрешившие статистику. Запуск учитывается после загрузки Unity, время — полными минутами при видимой вкладке.":"Umami Cloud. Only consenting visitors. Launches count when Unity loads; time is measured in whole visible-tab minutes.","Достигнут лимит событий отчёта. Возможен неполный результат.":"The event report limit was reached; results may be incomplete.",

    "Опубликовать на GitHub":"Publish to GitHub",
    "Публикация на":"Publish to",
    "Первый запуск может открыть вход в GitHub через Git Credential Manager. Потребуется Git for Windows. Не закрывай сервер до окончания.":"On first use, Git Credential Manager may open GitHub sign-in. Git for Windows is required. Keep the server running.",
    "Нет опубликованных игр.":"No published games.",
    "Обновить публичный сайт krpfsh.github.io? Игры, не отмеченные в локальном каталоге, будут удалены с сайта. История Git сохранится.":"Update krpfsh.github.io? Games not marked as published in the local catalog will be removed from the live site. Git history is retained.",
    "Подготавливаю сборки и отправляю на GitHub… Если откроется окно входа, авторизуйся.":"Preparing builds and pushing to GitHub… Sign in if prompted.",
    "Отправлено на GitHub. Дождись публикации Pages (до 10 минут).":"Pushed to GitHub. Wait for Pages deployment (up to 10 minutes).",
    "Изменений нет: репозиторий уже актуален.":"No changes: the repository is up to date.",

    "Управление":"Admin","УПРАВЛЕНИЕ":"ADMIN","Управление — Krpfsh":"Admin — Krpfsh",
    "Krpfsh — Игровое портфолио":"Krpfsh — Game portfolio","Игра — Krpfsh":"Game — Krpfsh",
    "Мои игры":"My games","Личное портфолио игровых проектов.":"My personal game portfolio.",
    "Проекты":"Projects","Поиск по названию":"Search by title","Жанр":"Genre","Все жанры":"All genres",
    "Сортировка":"Sort","Новые":"Newest","По названию":"By title","О сайте":"About",
    "Krpfsh — игровые проекты":"Krpfsh — game projects","Игровое портфолио":"Game portfolio","игровые проекты":"game projects",
    "← Все игры":"← All games","Игра запущена":"Game running","↻ Перезапустить":"↻ Restart","⛶ На весь экран":"⛶ Fullscreen",
    "О проекте":"About the game","Обложка игры":"Game cover","Ничего не найдено":"No results","Пока нет игр":"No games yet",
    "Попробуй другое название.":"Try another title.","В каталоге пока нет опубликованных проектов.":"No published games yet.",
    "Открыть ":"Open ","Обложка ":"Cover for ","▶ Играть":"▶ Play","Играть":"Play","Без описания":"No description",
    "Описание пока не добавлено.":"No description yet.","Версия сборки ":"Build version ","Контакты: ":"Contact: ",
    "Игра не найдена.":"Game not found.","Полноэкранный режим недоступен: ":"Fullscreen is unavailable: ",
    "Ошибка сервера":"Server error","Реклама":"Advertisement","Не удалось загрузить каталог: ":"Could not load catalog: ",
    "Без жанра":"Uncategorized","Экшен":"Action","Аркада":"Arcade","Головоломка":"Puzzle","Казуальная":"Casual",
    "Симулятор":"Simulation","Стратегия":"Strategy","Приключения":"Adventure","Хоррор":"Horror","Другое":"Other",
    "← На сайт":"← View site","Выйти":"Sign out","Вход":"Sign in","Пароль":"Password","Подтверди пароль":"Confirm password",
    "Войти":"Sign in","Разделы управления":"Admin sections","Игры":"Games","Статистика":"Statistics","Настройки":"Settings","Публикация":"Publishing",
    "Добавляй и обновляй сборки на локальном сервере.":"Add and update builds on the local server.","＋ Добавить игру":"+ Add game",
    "Все игры":"All games","Обновить":"Refresh",
    "Локальные запуски игрового окна и приблизительное время, пока вкладка видима. Не уникальные игроки и не статистика РСЯ. Экспортируемый статический сайт не передаёт эти данные.":"Local game launches and estimated visible-tab time. Not unique players or Yandex ad statistics. Static exports do not send these data.",
    "Всего запусков":"Total launches","Запусков за 7 дней":"Launches in 7 days","Время в видимой вкладке":"Visible-tab time",
    "Игра":"Game","Запуски":"Launches","7 дней":"7 days","Время":"Time","Настройки сайта":"Site settings","Портфолио":"Portfolio",
    "Имя / бренд":"Name / brand","Заголовок главной":"Homepage heading","Подзаголовок":"Subtitle","Расскажи о своих проектах":"Tell visitors about your projects",
    "Контакты":"Contact","По желанию":"Optional","Рекламные блоки РСЯ":"Yandex Advertising Network blocks",
    "На localhost реклама не загружается. Для публичного HTTPS-сайта после одобрения площадки укажи ID созданных RTB-блоков. Реклама не накладывается на игру и не обновляется автоматически.":"Ads do not load on localhost. For an approved public HTTPS site, enter the IDs of your RTB blocks. Ads do not cover the game or refresh automatically.",
    "Блок на главной":"Homepage ad block","Блок под описанием игры":"Ad block below game description",
    "Включить рекламу в публичном экспорте":"Enable ads in the public export",
    "Включение рекламы отключает заголовки строгой изоляции в экспорте; многопоточные Unity-сборки потребуют отдельной проверки.":"Enabling ads disables strict isolation headers in the export; multithreaded Unity builds need separate testing.",
    "Сохранить настройки":"Save settings","Публикация и резервные копии":"Publishing and backups","Публичный сайт":"Public website",
    "Готовый статический ZIP: опубликованные игры, обложки, страницы и настройки. Без админ-панели, пароля, черновиков и локальной статистики.":"Static ZIP with published games, covers, pages, and settings. No admin panel, password, drafts, or local statistics.",
    "Скачать публичный ZIP":"Download public ZIP","Размещай в корне домена на хостинге, поддерживающем нужные заголовки WebGL. Инструкция — PUBLISH.txt.":"Deploy at the domain root on hosting with WebGL header support. See PUBLISH.txt.",
    "Резервная копия":"Backup","Все проекты, включая черновики, настройки, хэш пароля и статистику. Используй для переноса или восстановления.":"All projects, including drafts, settings, password hash, and statistics. Use to migrate or restore.",
    "Скачать резервную копию":"Download backup","Храни этот архив приватно. Не загружай его на публичный хостинг.":"Keep this archive private. Do not upload it to public hosting.",
    "Экспорт создаётся при скачивании. Для больших игр это может занять время; не закрывай сервер до окончания.":"The export is created on download. Large games may take time; keep the server running.",
    "Загрузка…":"Loading…","Krpfsh — управление проектами":"Krpfsh — project management","Добавить игру":"Add game","Закрыть":"Close",
    "Название":"Title","Название проекта":"Project title","Описание":"Description","О чём эта игра?":"What is this game about?",
    "Показывать в каталоге и публичном экспорте":"Show in catalog and public export","Обложка (необязательно)":"Cover (optional)",
    "Сборка Unity WebGL (ZIP)":"Unity WebGL build (ZIP)","В архиве должен быть index.html и остальные файлы готовой сборки.":"The archive must contain index.html and the remaining build files.",
    "Сохранить":"Save","Создай пароль":"Create password","Минимум 8 символов. Пароль нужен для доступа к управлению играми.":"At least 8 characters. This password protects game management.",
    "Введи пароль для доступа к управлению играми.":"Enter your password to manage games.","Создать пароль и войти":"Create password and sign in",
    "Пароли не совпадают.":"Passwords do not match.","Не удалось подключиться: ":"Connection failed: ","Нет игр":"No games",
    "Добавь первую WebGL-сборку.":"Add your first WebGL build.","Сборка ":"Build ","Черновик":"Draft","Опубликована":"Published",
    "Редактировать":"Edit","Удалить":"Delete","Скачать":"Download","Скачать ZIP игры":"Download game ZIP","Редактировать игру":"Edit game",
    "Если не выбрать файл, останется текущая обложка.":"Leave empty to keep the current cover.","PNG, JPG или WebP до 10 МБ.":"PNG, JPG or WebP up to 10 MB.",
    "Оставь пустым, чтобы сохранить текущую сборку.":"Leave empty to keep the current build.","В архиве должен быть index.html и остальные файлы сборки.":"The archive must contain index.html and the remaining build files.",
    "Сохранить изменения":"Save changes","Добавить в портфолио":"Add to portfolio","Распаковываю сборку…":"Extracting build…",
    "Не удалось загрузить архив.":"Could not upload archive.","Некорректный ответ сервера.":"Invalid server response.",
    "Выбери ZIP со сборкой.":"Choose a build ZIP.","ZIP не должен превышать 2 ГБ.":"ZIP must not exceed 2 GB.",
    "Выбери PNG, JPG или WebP до 10 МБ.":"Choose PNG, JPG or WebP up to 10 MB.",
    "Заменить текущую сборку? Закрой игру в других вкладках перед обновлением.":"Replace the current build? Close the game in other tabs before updating.",
    "Загружаю архив…":"Uploading archive…","Сохраняю изменения…":"Saving changes…","Изменения сохранены, но обложка не сохранилась: ":"Changes saved, but cover upload failed: ",
    "Изменения сохранены.":"Changes saved.","Игра удалена.":"Game deleted.","Удалить «":"Delete “","» вместе с локальной сборкой? Исходный ZIP вне сайта не будет затронут.":"” and its local build? The original ZIP outside the website will not be affected.",
    " ч ":" h "," мин":" min"," сек":" sec","Сохраняю…":"Saving…","Настройки сохранены.":"Settings saved.",
    "Нет доступа.":"Access denied.","Нет доступа. Войдите в админ-панель.":"Access denied. Sign in to the admin panel.",
    "Неверный пароль.":"Incorrect password.","Пароль должен содержать минимум 8 символов.":"Password must have at least 8 characters.",
    "Пароль уже создан. Войдите в панель.":"Password already exists. Sign in.","Сначала создайте пароль.":"Create a password first.",
    "В ZIP не найден index.html. Добавь готовую WebGL-сборку, а не Unity-проект.":"No index.html found in ZIP. Upload a completed WebGL build, not a Unity project.",
    "Не удалось сохранить файлы. Проверь свободное место и права доступа.":"Could not save files. Check free disk space and permissions.",
    "Укажи название до 100 символов и описание до 2000.":"Enter a title up to 100 characters and description up to 2,000.",
    "Не удалось создать архив. Проверь свободное место.":"Could not create archive. Check available disk space.",
    "Запрос отклонён.":"Request rejected.","Не удалось выполнить вход.":"Sign-in failed."
  };
  let language="ru";
  try { if(localStorage.getItem("portfolio-language")==="en")language="en"; } catch {}
  window.t = value => language==="en"?(translations[value]??value):value;
  window.portfolioLanguage=()=>language;
  const originals=[];
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walk.nextNode()){
    const n=walk.currentNode;
    const raw=n.nodeValue, trimmed=raw.trim();
    if(trimmed && Object.hasOwn(translations,trimmed))originals.push(()=>{if(n.isConnected)n.nodeValue=raw.replace(trimmed,window.t(trimmed));});
  }
  for(const el of document.querySelectorAll("[placeholder],[aria-label],[alt],[title]")){
    for(const attr of ["placeholder","aria-label","alt","title"]){
      const value=el.getAttribute(attr);if(value&&Object.hasOwn(translations,value))originals.push(()=>el.setAttribute(attr,window.t(value)));
    }
  }
  const title=document.title; originals.push(()=>{document.title=window.t(title);});
  const switcher=document.createElement("div");switcher.className="language-switch";switcher.setAttribute("role","group");switcher.setAttribute("aria-label","Language / Язык");
  for(const [code,label] of [["ru","Русский"],["en","English"]]){
    const button=document.createElement("button");button.type="button";button.dataset.language=code;button.title=label;button.setAttribute("aria-label",label);
    const flag=document.createElement("span");flag.className="flag flag-"+code;flag.setAttribute("aria-hidden","true");button.append(flag,document.createTextNode(code.toUpperCase()));
    button.onclick=()=>{
      if(language===code)return;
      language=code;try{localStorage.setItem("portfolio-language",language);}catch{}
      apply();window.dispatchEvent(new CustomEvent("portfolio-language-change"));
    };
    switcher.append(button);
  }
  const bar=document.querySelector(".topbar");
  if(bar)bar.append(switcher);
  function apply(){
    document.documentElement.lang=language;
    for(const fn of originals)fn();
    for(const button of switcher.children){const active=button.dataset.language===language;button.classList.toggle("selected",active);button.setAttribute("aria-pressed",String(active));}
  }
  apply();
})();
