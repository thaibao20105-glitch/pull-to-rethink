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

Public website text is translated through Google's public translation endpoint, one text item at a time with caching and limited parallel requests. This avoids the fragile marker-based batching used in the earlier version. Translation needs an internet connection and the public endpoint can still be rate-limited or unavailable. The language chooser closes immediately after selection and never blocks the site. Any text that fails to translate remains readable in English; reopen the globe to retry.

Form values and application details are excluded from translation requests. Only public page text and interface labels are sent to the translation service.

## Layout
The main page and hero use centred max-width containers with responsive side padding. Quiz result and challenge content generated after page load is watched and translated as it appears.

## Before public launch
- Have a supervising teacher review translations and the privacy notice.
- Complete the bracketed contact, access and retention details in `privacy.html`.
- Confirm the application endpoint and spreadsheet access controls with the supervising teacher.
- Test all four languages, quiz questions, result chart, each challenge day, the application form and mobile layout.
