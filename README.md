# Adressbuch-Erfassung (test version)

Transcription page for section II of the Poznań Adressbücher. Everything runs in the browser: drafts are kept in the browser, and "Abgeben" saves each finished column as a JSON file.

## Put it online with GitHub Pages (about 10 minutes, free)

1. On github.com, click **+** (top right) → **New repository**. Name: `adressbuch-erfassung`, visibility **Public**, then **Create repository**.
2. On the new repository page, click **uploading an existing file**. Open the unzipped folder and drag its contents (`index.html`, the `img` folder, `README.md`, the `apps-script` folder) into the upload box. Click **Commit changes**.
3. Go to **Settings** → **Pages**. Under "Build and deployment": Source **Deploy from a branch**, Branch **main**, folder **/ (root)**, then **Save**.
4. After 1–2 minutes (sometimes up to 10), the same page shows "Your site is live at `https://YOUR-NAME.github.io/adressbuch-erfassung/`".

## Links to send

- `https://YOUR-NAME.github.io/adressbuch-erfassung/?ra=koautor1`
- `https://YOUR-NAME.github.io/adressbuch-erfassung/?ra=koautor2`

Both links get the same three tasks: the 1905 example (for practice, cannot be submitted) and the two random columns, 1876 p. 20 column 1 and 1913 p. 210* column 2.
Without `?ra=…` the page opens in test mode with all four tasks (for you).

Drafts are stored per link in the browser, so each person should stay on the same computer and browser until they have submitted.

## What the co-authors do

1. Open their link on a laptop (Chrome, Firefox, Edge or Safari) and read the tab **Regeln** ("So geht's").
2. Optionally, try the example task.
3. For each random column: fill in "Straße am Anfang", type the column, click **Abgeben**. A file such as `koautor1_1876-p022-c1_20261210-1530.json` is downloaded.
4. Email the two files back.

## Changing names or tasks

Open `index.html` on GitHub, click the pencil icon, find `const ASSIGN = {` near the top of the script, change the codes or task lists, and commit. The page updates after about a minute. Codes may contain letters, digits, `-` and `_`.

## Note

The repository and the page are public: anyone with the link can open them. The scans are 1876–1913 prints from the Wielkopolska Biblioteka Cyfrowa; their terms for re-hosting have not been checked yet. You can delete the repository after the test (Settings → Danger Zone).

## Later, for the RAs: automatic upload to Google Drive (optional, about 10 minutes)

1. Create a Google Drive folder for the submissions and copy its ID from the address bar (the part after `/folders/`).
2. On script.google.com, create a **New project**, paste the content of `apps-script/Code.gs`, enter the folder ID and the RA codes at the top, and save.
3. **Deploy** → **New deployment** → type **Web app**, Execute as **Me**, Who has access **Anyone** → **Deploy**, allow access, and copy the web app URL (it ends in `/exec`).
4. In `index.html`, set `const SUBMIT_URL = '…the URL…';` and commit.

From then on, "Abgeben" sends each column to the Drive folder and still downloads a copy. "Anyone" means anyone with the URL can send to the script; it stores only files from the codes listed in it.
The page side of this was tested against a stand-in server, not against Google itself, so submit one test column yourself before the RAs start.
