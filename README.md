# Smart Expense Tracker – Progressive Web Application

A beginner-friendly Expense Tracker PWA built with React and Vite.

## Features
- Add expenses with a name, amount, category and date.
- View the total amount and transaction count.
- Filter transactions by category.
- Delete an expense.
- Save expenses in browser local storage.
- Responsive layout for mobile, tablet and desktop.
- Installable PWA using a Web App Manifest.
- Service worker caches the app shell for offline launching after the first successful visit.

## Technologies and why they are used
- **React:** Reusable components and state management for the user interface.
- **HTML5:** Semantic structure and form controls.
- **CSS3:** Responsive design for different screen sizes.
- **JavaScript:** Expense calculations, filtering, validation and browser storage.
- **Local Storage:** Keeps expense records in the user's browser without needing a server.
- **Web App Manifest:** Supplies the app name, icon, theme and standalone display settings.
- **Service Worker:** Caches application files to support offline access.
- **Vite:** Fast development server and production build tool.

## Run the application
1. Install Node.js (LTS).
2. Extract this project folder.
3. Open a terminal inside the project folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Test the PWA
1. Build the production version:

   ```bash
   npm run build
   npm run preview
   ```

2. Open the preview URL in Chrome.
3. Use Chrome DevTools → Application to inspect the Manifest and Service Worker.
4. Install the application using the install icon in the browser address bar (availability depends on browser and secure context).
5. After the first successful load, test by disconnecting the internet and reloading the app.

> Note: Service workers require HTTPS or localhost. The Google Fonts import is optional and may not load offline; the application uses fallback fonts.

## Upload to GitHub
Create a new empty GitHub repository named `smart-expense-tracker-pwa`. Then run these commands in this folder:

```bash
git init
git add .
git commit -m "Create Smart Expense Tracker PWA"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/smart-expense-tracker-pwa.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Your repository link will be:

`https://github.com/YOUR-USERNAME/smart-expense-tracker-pwa`

## Deploy with GitHub Pages (optional)
The repository stores the source code. To publish a working live website, configure Vite's `base` setting for the repository name, build the project, and deploy the `dist` folder using GitHub Pages or another static hosting provider.
