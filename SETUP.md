# Pull to Rethink — complete multilingual website

## Run the website
Keep all files in the same folder:
- `index.html` — main website
- `style.css` — layout and styling
- `app.js` — quiz, results, challenges and application form
- `data.js` — seven feed types, quiz questions and challenge content
- `config.js` — School Ambassador application endpoint
- `i18n.js` — language picker and page translation
- `privacy.html` — privacy notice draft

Open the folder in Visual Studio Code and use Live Server. Do not open the HTML file directly as `file://`.

## Languages
The first visit opens a chooser for English, Vietnamese, Simplified Chinese and Traditional Chinese. A globe button remains at the bottom-right for later changes. The selected language is saved in that browser.

Translation uses Google's website translation widget, loaded invisibly by `i18n.js`. It translates the whole page, including quiz questions, results and challenge days that appear after the page loads. The project name stays untranslated. Switching back to English reloads the page. Translation needs an internet connection; if the service cannot be reached, the page stays in English and a message appears.

Text typed into the application form is not translated or sent to the translation service.

## Layout
The main page and hero use centred max-width containers with responsive side padding. Quiz result and challenge content generated after page load is watched and translated as it appears.

## Before public launch
- Have a supervising teacher review translations and the privacy notice.
- Complete the bracketed contact, access and retention details in `privacy.html`.
- Confirm the application endpoint and spreadsheet access controls with the supervising teacher.
- Test all four languages, quiz questions, result chart, each challenge day, the application form and mobile layout.
