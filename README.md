# Ihaw Overload — a Filipino street-food idle game

**By Eve Estorninos** · AI Web Project · Instructor: Binazir Farokhi

## The idea and the problem it solves
Ihaw Overload is a cozy pixel-art idle game where you run a Filipino street-food cart that sells fishball, isaw, kwek-kwek, BBQ and betamax. Your cart keeps selling even while you're away, you upgrade it at a mini sari-sari store, and you unlock new places to park it: a night market, a palengke, a barangay street and a 24-hour pares corner. You can even adopt a stray **aspin** (dog) or **puspin** (cat) who brings your stall good luck.

Regular customers (suki) walk up and ask for food in Taglish. Many players don't speak Tagalog, so a **Hugging Face translation model** turns the request into English when you tap **Translate**. Players can enjoy Filipino street-food culture and pick up real phrases (like *"pabili po"* and *"isa lang po"*) while they play.

## Tools used
- HTML, CSS, JavaScript (no framework)
- **Firebase Authentication**: email + password sign-up and login
- **Firebase Firestore**: a record of each user (`users/{uid}`) and their saved game (`players/{uid}`)
- **Hugging Face**: the `Helsinki-NLP/opus-mt-tl-en` translation model, run in the browser with **Transformers.js** (Hugging Face's JavaScript library), plus a free Static Space that demos it
- **AI image generator:** Google Gemini (free) for the logo and day and night backgrounds for all four locations (9 images)
- **Claude** (Anthropic) to plan and build the project step by step. My instructor approved using Claude instead of Codex. The prompts are listed below.
- Figma (early wireframes), Git and GitHub
- Google Fonts: Silkscreen and DotGothic16

## Hugging Face feature
- **Space:** https://huggingface.co/spaces/wafflefrI3s/ihaw-overload-translator (Suki Translator demo)
- **Model:** `Helsinki-NLP/opus-mt-tl-en` (Tagalog → English), using the ONNX copy `HackitzLabs/opus-mt-tl-en` so it can run in a browser
- **Library:** Transformers.js (`@huggingface/transformers`), loaded from a CDN
- **What it does:** When a suki asks for food in Taglish, tapping **Translate** runs their line through the model. The game shows a clean English version of the order in big text, and the AI's own translation underneath ("Hugging Face AI says: …").
- **Why:** It makes the game playable for people who don't speak Tagalog and teaches them real street-food phrases.
- **How it runs:** The model runs in the player's browser. It downloads once (about 75 MB), then the browser caches it. There's no server and no token, so nothing secret is in this repo.
- The Space's code is its `index.html` (see the **Files** tab on the Space). The game's version is at the bottom of `game.html`, and the model name is in `settings.js`.

## AI-generated images
| File | Used for | Tool | Prompt |
|---|---|---|---|
| `images/logo.png` | Logo on the login page and in the top bar | Google Gemini | *"Pixel art logo for a Filipino street food stall game called Ihaw Overload, a small yellow and blue street food cart with skewers of fishball and isaw, bold chunky pixel style, plain white background, no text"* (I removed the white background afterwards) |
| `images/bg-day.png` | Night-market background (day) | Google Gemini | *"Pixel art Filipino night market street in the daytime, red market tents on both sides, string lights overhead, buildings behind, cozy 16-bit game background, empty space in the middle bottom for a food cart, no people, no text, wide 16:9"* |
| `images/bg-night.png` | Night-market background (night) | Google Gemini | *"Now make the same scene at night with the string lights and tents glowing (asked in the same chat, after the day background)"* |
| `images/palengke-day.png`, `palengke-night.png` | Palengke location | Google Gemini | *"Pixel art Filipino wet market (palengke) in the daytime, colorful beach umbrellas over vegetable and fish stalls, baskets of fruit, tin roofs, cozy 16-bit game background, same style as before, empty space in the middle bottom for a food cart, no people, no text, wide 16:9"*, then *"Now make the same scene at night with warm lights glowing"* |
| `images/barangay-day.png`, `barangay-night.png` | Barangay street location | Google Gemini | *"Pixel art quiet Filipino barangay street in the daytime, small concrete houses with colorful gates, a basketball hoop, tangled electric wires, a rooster on a fence, potted plants, cozy 16-bit game background, same style as before, empty space in the middle bottom for a food cart, no people, no text, wide 16:9"*, then the same night prompt |
| `images/pares-day.png`, `pares-night.png` | Pares corner location | Google Gemini | *"Pixel art small Filipino street corner eatery (pares house) in the daytime, open-front carinderia with a hand-painted sign, plastic stools and tables, a jeepney parked nearby, cozy 16-bit game background, same style as before, empty space in the middle bottom for a food cart, no people, no text, wide 16:9"*, then the same night prompt |

**Page background:** the same pixel sky as inside the game (blue bands with pixel clouds by day, dark blue with pixel stars by night).

## Development prompts (Claude)
I built the project in stages with Claude instead of asking for everything in one prompt. These are my main prompts and what each one did.

1. **Choosing the idea.** *"I'm choosing an AI application project and feel stuck… First, ask me a few focused questions… Then suggest 5 project ideas… Rank the ideas by feasibility and low privacy risk."*
   Claude asked about my timeline, skills and topics, read the project brief, and suggested privacy-safe ideas. I picked a Filipino street-food idle game: *"would an idle game work? ihaw ihaw or like a filipino street food vendor simulation"*.
2. **Wireframes.** I asked to see layouts in Figma. Claude made wireframes for the login page, the game screen and the pop-ups.
3. **First preview.** *"i want to see overall site today… not the perfect results"*. Claude built a clickable login page and game page.
4. **Making it a real idle game.** *"this doesnt feel like an IDLE game"*. Claude rebuilt the game so coins come in automatically from food stations, with upgrades and earnings while you're away.
5. **Visual style.** I shared pixel-art and cozy cooking-game references. Claude restyled everything as pixel art.
6. **Setting and day/night.** I shared photos of Filipino street-food carts and a night market: *"i kind of want this as my visual setting… switching to night or day theme"*. Claude drew the street-food cart scene and added a Day/Night switch.
7. **Colours and login.** *"i dont like the current ui color palette like the bricks"*, then *"change the login menu use this as visual reference"* and *"change the title and login color"*. Claude changed the colours to sun-faded street colours, made the login look like a pixel game menu with an ukay-ukay awning, and changed the fonts.
8. **Locations.** *"they could also change their background location with these photos"*. Claude added four unlockable locations (Night market, Palengke, Barangay street, Pares corner).
9. **Sari-sari store and parked cart.** *"for the upgrades im thinking of having a mini sari sari store"* and *"have the cart parked"*. Upgrades became products in a sari-sari store window, and the location cards show the cart parked.
10. **Suki, translation and minimize.** *"when the suki shows up it is also at an awkward spot… the translated text… can be hardly read… it can also be minimized"*. The suki now walks up to the cart with a speech bubble, the translation is larger and easier to read, and Minimize / Pop out shows just the stall, still with the vendor character.
11. **Finishing the brief.** *"i wanna finish this now"*. Claude added Firebase Authentication, Firestore user records and game saving, the Hugging Face translation call, and the image slots, and tested them.
12. **Name.** *"change the name to ihaw overload"*. Renamed the game from Ihaw-Ihaw to Ihaw Overload.
13. **A new look and a pet.** *"it looks entirely similar to my comet and crumb assignment… the whole vibe but the concept is well executed… we can have an option to keep a stray dog or cat"*. Claude tried a jeepney pop-art restyle, but it ended up looking even closer to that assignment (*"now it looks like the comet and crumb… please bring back the old one"*), so we went back to the cozy pixel look. The stray stayed: you can adopt an aspin or puspin, name them and pet them, for +10% luck.
14. **Background.** *"for the background set this as a color scheme please or have it pixelated but blurry"* with a Manila street photo. Claude pixelated and blurred it into day and night page backgrounds.
15. **Food station trays.** *"for food stations i actually want the layout to look like this like they're spread"* with a photo of a street-food cart. The food stations became a stainless steel cart counter: fried food in wire baskets, grilled skewers in steel pans, and more skewers spread in each tray the more you own.
16. **Spacing and sky.** *"spacing looks weird again please make sure it is consistent, the game and food station could be the same height? also the background could just be the sky?"*. The game scene and food stations are now the same height, all sections use the same spacing, and the page background became a pixelated sky using the photo's sky colours.
17. **White panels and matching sky.** *"i dont like the beige, also just match the background to the games background"*. Panels became white, and the page background now uses the same pixel sky as inside the game.
18. **A start screen before logging in.** *"instead of having our character on their stall already, i wanna show first yung siya lang getting ready to go at yung stray pets na ma adopt… lalagay mo yung login sign up option sa ilalim nung character then pag ni click dun ka pa lang dadalhin sa mismong login page"* (instead of the character already at his stall, show him getting ready to go with the stray pets you can adopt; put the log in / sign up buttons under him, and only take you to the login page after you click one), with a street-cart photo for reference. The login page now opens on a start screen: the vendor waves next to his covered cart ("SARADO PA", not open yet), with a stray dog and cat asking to be adopted, and LOG IN / SIGN UP buttons under him. Clicking a button opens the same login card as before, and a Back button (or the browser's back) returns to the start screen.
19. **A livelier sari-sari store with Lola.** *"the sari sari store looks a little basic, lets make it kind of similar to our ihaw stall but not exaggerated… let's have a 'lola' peeking out everytime you hover your mouse, she will wave at you and ask you what you need to be upgraded"*, with a photo of a real sari-sari store. The store now matches the cart: a blue sign with yellow letters, a wooden frame, colourful snack packets hanging from the top, and shelves of jars and bottles. Lola sits behind the counter, waving, and asks *"Anak, ano'ng gusto mong ipa-upgrade?"* ("Dear, what would you like to upgrade?"). At first she only peeked out on hover, but I kept her on screen so every player sees her: hover is easy to miss, and phones don't have it.

## Problems and how I solved them
- **It wasn't really an idle game at first.** The first version made you fill every order by hand. I redesigned it so stations earn automatically and you earn while away.
- **The suki card pushed the whole page down** when it appeared. It now appears inside the scene as a customer with a speech bubble, so nothing else moves.
- **The translated text was hard to read.** I made it bigger, darker and boxed, with an "IN ENGLISH" label.
- **The location backgrounds were hidden behind the cart.** I moved them up so they sit behind the cart on a sidewalk.
- **Keeping secrets out of a public repo.** There are no passwords, tokens, private keys or `.env` files in this repo. At first I kept `firebase-config.js` out too. To put the game online with GitHub Pages, I added it: Firebase's web config only identifies the project and is meant to be included in web pages. The data is protected by the Firestore rules in `firestore.rules`, so each player can only read and write their own records. The Hugging Face Space is public, so no token is needed.
- **Gradio Spaces became paid.** My plan was a Gradio Space running the model in Python, but Hugging Face now only lets free accounts create Static Spaces. So I ran the same model in the browser with Transformers.js instead, and made a Static Space that demos it.
- **The AI translation wasn't accurate.** A general many-languages model gave odd results, so I switched to a Tagalog-only model. It still struggled with Taglish and food names (it read "isaw" as "irons"). I added a small food glossary: food names are swapped for everyday English words before translating, then swapped back after. It's still a first draft, so the game shows a clean English order in big text and the AI's attempt underneath. That way players always understand, and you can still see what the AI did.
- **The model takes a moment to load the first time.** The game starts downloading it quietly a few seconds after loading, shows "Translating…" while it works, and falls back to the clean English line if it can't load.
- **Login said "Something went wrong".** The error was hidden behind a general message, so I made the page show Firebase's error code. It turned out Email/Password sign-in wasn't saved in Firebase yet.
- **Worrying it looked like another assignment of mine.** I tried a completely different jeepney pop-art style, but it looked even more similar, so I went back to the cozy pixel version, which is based on Filipino street-food references.
- **Pop out** uses the Document Picture-in-Picture feature, which only works in Chrome and Edge. In other browsers the mini stall stays on the page.

## Ollama / n8n
Not used. An offline chatbot or an automation didn't add anything useful to this game.

## How to run it
1. Clone this repository.
2. `firebase-config.js` has my Firebase web config. To use your own Firebase project, replace it using `firebase-config.example.js` as a template. (Without it, the game runs in preview mode and saves in the browser only.)

**Play online:** https://toastmalone3007.github.io/ihaw-overload/
3. In the Firebase console, turn on **Authentication → Email/Password**, create a **Firestore** database, and paste the rules from `firestore.rules` under **Firestore → Rules**.
4. `settings.js` already names the Hugging Face model. No token is needed.
5. Start a local server in the folder (for example the VS Code **Live Server** extension) and open `index.html`.
6. Sign up, then play. Tap the cart, buy stations at the right and upgrades at the sari-sari store, adopt the stray when one shows up, and switch **Day / Night**. Unlock new **Locations** as you earn. **Minimize** shrinks the game to a small stall, and in Chrome or Edge **Pop out** keeps it on top of other windows.
7. Testing tools (extra coins, "pretend I was away", "suki now") appear if you add `?dev` to the end of the game's address.
