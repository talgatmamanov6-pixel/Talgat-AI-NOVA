# Talgat AI — пакет материалов для маркетов

Версия проекта: **2.1.1**  
Текущий Android applicationId: `ai.talgat.studio`  
Текущая версия Android: versionCode 22 / versionName 2.1.1.

## Позиционирование

Универсальный AI-помощник для обучения, работы с текстом и файлами, программирования, проектирования и голосового взаимодействия. Основной диалог доступен в гостевом режиме. Регистрация остаётся необязательной и нужна только для аккаунтных функций.

Не обещать «все знания мира», «полную Википедию», гарантированно правильные ответы, автономную работу AI без интернета или управление телефоном.

## Google Play — русский

**Название:** Talgat AI — умный помощник  
**Краткое описание:** ИИ для знаний, учёбы, голоса, файлов, кода и проектов.

**Полное описание:**

Talgat AI — универсальный помощник на русском и казахском языках. Задавайте вопросы, изучайте сложные темы, разбирайте задачи, работайте с текстами и документами, создавайте программный код и проектные заготовки.

Возможности:
- диалог с AI без обязательной регистрации;
- объяснения по физике, химии, биологии, математике и другим предметам;
- разбор изображений и поддерживаемых документов;
- голосовой ввод и озвучивание, если соответствующие сервисы доступны;
- помощь с программированием, сайтами, приложениями и IT-проектами;
- создание изображений и эскизов при подключённом серверном сервисе;
- локальное сохранение гостевой истории на устройстве;
- установка как Android-приложения или веб-приложения.

Для работы AI-функций требуется интернет. Доступность отдельных голосовых и графических функций зависит от серверной конфигурации и внешних поставщиков. AI может ошибаться: проверяйте факты, расчёты, код и важные решения. Приложение не заменяет врача, юриста, финансового или иного профильного специалиста.

## Google Play — қазақша

**Атауы:** Talgat AI — ақылды көмекші  
**Қысқаша сипаттама:** Білім, оқу, дауыс, файлдар, код және жобаларға арналған AI.

**Толық сипаттама:**

Talgat AI — қазақ және орыс тілдерінде жұмыс істейтін әмбебап AI-көмекші. Сұрақ қойыңыз, күрделі тақырыптарды түсініңіз, есептерді талдаңыз, мәтіндермен және құжаттармен жұмыс істеңіз, бағдарламалық код пен жобалардың бастапқы нұсқаларын жасаңыз.

Мүмкіндіктері:
- міндетті тіркеусіз AI-мен сөйлесу;
- физика, химия, биология, математика және басқа пәндерді түсіндіру;
- суреттер мен қолдау көрсетілетін құжаттарды талдау;
- серверде тиісті қызмет қосылған жағдайда дауыспен енгізу және жауапты дыбыстау;
- бағдарламалау, сайттар, қосымшалар және IT-жобалар бойынша көмек;
- серверлік қызмет қосылған жағдайда суреттер мен эскиздер жасау;
- қонақ режиміндегі сөйлесулерді құрылғыда сақтау;
- Android қолданбасы немесе веб-қолданба ретінде пайдалану.

AI мүмкіндіктері үшін интернет қажет. Кейбір функциялардың қолжетімділігі сервер баптауларына және сыртқы қызметтерге байланысты. Жасанды интеллект қате жіберуі мүмкін. Маңызды ақпаратты, есептерді және кодты тексеріңіз. Қосымша дәрігерді, заңгерді немесе басқа маманды алмастырмайды.

## Google Play — English

**Title:** Talgat AI — Smart Assistant  
**Short description:** AI for learning, voice, files, coding and project work.

**Full description:**

Talgat AI is a general-purpose assistant for learning, writing, supported documents, programming and project planning. Chat in Russian or Kazakh, ask questions, explore science and mathematics, analyze supported files, draft code and plan websites or apps.

Features:
- guest chat with no mandatory account;
- explanations across science, mathematics and general topics;
- supported image and document analysis;
- voice input and speech output when configured services are available;
- help with code, websites, apps and IT projects;
- image and concept generation when the server-side provider is enabled;
- guest conversation history stored locally on the device;
- Android app and installable web app access.

An internet connection is required for AI features. Some voice and image features depend on server configuration and third-party providers. AI-generated content may be inaccurate; verify important facts, calculations and code. The app does not replace professional medical, legal or financial advice.

## Store metadata

- Suggested category: Productivity. Secondary positioning: Education.
- Suggested keywords: AI assistant, learning, Russian, Kazakh, voice, documents, coding, programming, mathematics, science.
- Age rating: **not assigned**. Complete the official IARC / store questionnaire after final content and moderation review. Do not assume a rating.
- App identifier: `ai.talgat.studio` (confirm it is available and owned in the target Play Console before release).
- App Store subtitle / promotional text and screenshots must be reviewed for each storefront separately.

## Required assets and release tasks

1. 512×512 Play Store icon and adaptive Android launcher icon.
2. At least two phone screenshots showing real app UI; add tablet screenshots only if supported.
3. Feature graphic 1024×500 for Google Play.
4. App Store screenshot sets for each required device size if publishing on iOS.
5. Final privacy policy URL with a real publisher contact address.
6. Complete Data safety / App Privacy declarations, content rating and target-audience forms.
7. Verify package ownership, stable upload key, Play App Signing and release AAB.
8. Run closed testing on physical Android devices; collect crash and ANR results.
9. Verify account deletion and data deletion flows if account creation is offered.
10. Do not publish until all declarations match actual SDKs, network traffic and retention practices.

## Signing and build status

The CI workflow builds a **non-debuggable, test-signed APK** with package id `ai.talgat.studio.test` and version label `2.1.1-test`, using a one-time key generated for that run. It can be installed alongside the eventual store app and is suitable for sideloaded testing. The ephemeral signing key is not retained, so a later test build may need the previous test build removed before reinstalling. It is **not** the production package id or Play Store upload key and does not replace a release AAB.

A permanent publisher-controlled signing key is required for repeatable releases and store publication. Do not put that key or its password in the repository.
