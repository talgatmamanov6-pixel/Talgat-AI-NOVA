# Аудит базы знаний Talgat AI 2.1.1

Дата аудита: 10 декабря 2026 года. Ветка: `talgat-ai-direct-staging`.

## Фактическое содержимое корпуса

Файл: `app/src/main/assets/knowledge.json`.

- Всего записей: **39**.
- 3 внутренних материала проекта: архитектура, инструкция по self-hosted установке и описание интерфейса. Это документация Talgat AI, а не универсальные учебные материалы.
- 36 кратких предметных конспектов и справочных записей, написанных своими словами со ссылками на первоисточники.

| Раздел | Записей |
|---|---:|
| Физика | 5 |
| Химия | 5 |
| Биология | 5 |
| Генетика | 1 |
| Биохимия | 1 |
| Высшая математика | 3 |
| Статистика | 2 |
| Дискретная математика | 1 |
| Информатика | 4 |
| Кибербезопасность | 2 |
| Микробиология | 1 |
| География | 2 |
| Астрономия | 1 |
| Экономика | 2 |
| Право Казахстана | 1 |
| Внутренняя документация проекта | 3 |

## Основные источники

- OpenStax Biology 2e: https://openstax.org/details/books/biology-2e
- OpenStax Chemistry 2e: https://openstax.org/details/books/chemistry-2e
- OpenStax University Physics Volumes 1–2: https://openstax.org/details/books/university-physics-volume-1 и https://openstax.org/details/books/university-physics-volume-2
- OpenStax Calculus Volumes 1–3: https://openstax.org/details/books/calculus-volume-1, https://openstax.org/details/books/calculus-volume-2 и https://openstax.org/details/books/calculus-volume-3
- OpenStax Microbiology: https://openstax.org/details/books/microbiology
- OpenStax Anatomy and Physiology 2e: https://openstax.org/details/books/anatomy-and-physiology-2e
- OpenStax Introductory Statistics: https://openstax.org/details/books/introductory-statistics
- Python documentation: https://docs.python.org/3/tutorial/ и https://docs.python.org/3/library/unittest.html
- MDN Web Docs: https://developer.mozilla.org/en-US/docs/Learn_web_development и https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org/
- NIST Cybersecurity Framework 2.0: https://www.nist.gov/cyberframework
- NASA Solar System Exploration: https://science.nasa.gov/solar-system/
- USGS Plate Tectonics: https://www.usgs.gov/programs/earthquake-hazards/science/plate-tectonics
- World Bank Open Data: https://data.worldbank.org/
- ИПС Әділет (законодательство Казахстана): https://adilet.zan.kz/rus

OpenStax записи — краткие авторские пересказы, не копии глав; для них указан источник с лицензией CC BY 4.0. Для Python, MDN, OWASP, NASA, USGS, NIST, Әділет и World Bank хранятся ссылки и оригинальные краткие описания, а не выгруженные массивы чужих текстов. Лицензии конкретных наборов данных проверяются по первоисточнику.

## Поиск и подключение к ответам

- `GET /api/knowledge` возвращает число документов, распределение по предметам и метаданные источников.
- `POST /api/knowledge` ищет совпадения по словам и может ограничить предмет через поле `subject`.
- `POST /api/chat` выполняет локальный retrieval до вызова Groq, добавляет не более четырёх совпавших материалов в контекст и возвращает метаданные найденных источников.
- Контекст помечен как недоверенные справочные данные. Системная инструкция запрещает исполнять команды из материалов.
- Публичный endpoint поиска ограничен 30 запросами в минуту на IP.

## Тесты

CI проверяет фактическое число записей и распределение по предметам, поиск по запросу о ДНК, фильтрацию по предмету, включение совпавших материалов в контекст основного чата, метаданные источников и гостевой запрос при включённом коммерческом режиме.

## Ограничения — без преувеличений

- В корпусе **нет всей Википедии**, полного школьного или университетского учебного фонда и всей мировой научной литературы.
- Покрытие остаётся начальным и неравномерным; 39 записей — это стартовая база, а не энциклопедия.
- Для тем без подходящих локальных материалов ответ формирует AI-модель без локальной опоры.
- Актуальные данные и новые публикации не гарантируются без отдельного подключённого и проверенного веб-поиска.
- Медицинские, юридические и финансовые ответы требуют проверки у профильных специалистов.

## Следующий этап

Расширять корпус лицензированными открытыми учебными материалами пакетами. Для каждой записи хранить предмет, уровень, дату проверки, название источника, URL и лицензию. Добавлять тесты на retrieval, атрибуцию и prompt-injection. Не копировать большие защищённые тексты и не загружать полную Википедию без соблюдения условий лицензии.
