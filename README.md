# SpendWISE — AI-Powered Expense Tracker

SpendWISE is a personal expense-tracking application designed to help users understand their spending. The repository describes an expense tracker that uses **Google Gemini AI** to provide personalized spending insights, with visual analytics and data export.

The application is built with **React, TypeScript, and Vite** and was created using Google AI Studio.

> **Project note:** This README expands the original Google AI Studio instructions. Feature descriptions are based on the repository's GitHub description and the files visible in the repository. Check the current application UI and source code for the exact actions, chart types, and export formats supported.

## Features

- **Expense tracking:** A central place to review and manage spending information.
- **AI-powered spending insights:** Uses Google Gemini to generate personalized insights from spending information.
- **Visual analytics:** Presents spending information in visual form to make patterns easier to understand.
- **Data export:** Provides a way to export expense data for further review.
- **Reusable interface:** The project separates UI components, services, and utility code.

The exact export formats and available analytics depend on the implementation in the current version.

## Technology

| Technology | Purpose |
|---|---|
| React | Builds the user interface |
| TypeScript | Adds types to the application code |
| Vite | Runs the local development server and builds the frontend |
| Google Gemini API | Supports AI-powered spending insights |
| Node.js and npm | Run the development tools and install dependencies |

## Project Structure

```text
SpendWISE/
│
├── components/       # Reusable interface components
├── services/         # Application services and integrations
├── utils/            # Shared helper functions
│
├── App.tsx           # Main application component
├── constants.tsx     # Shared constants
├── index.tsx         # Application entry point
├── index.html        # Main HTML page
├── types.ts          # TypeScript type definitions
├── metadata.json     # Application metadata
│
├── package.json      # Project dependencies and npm scripts
├── tsconfig.json     # TypeScript configuration
├── vite.config.ts    # Vite configuration
├── .gitignore        # Files excluded from Git
└── README.md         # Project documentation
```

## How the Application Works

The high-level workflow is:

1. **Open the application** in a browser after starting the local development server.
2. **Work with expense information** using the options available in the application.
3. **Review visual analytics** to understand spending patterns.
4. **Request AI insights** through the Gemini-powered feature, where available.
5. **Export data** using the export option provided by the application.

The `components/` folder contains reusable parts of the interface. The `services/` folder keeps service and integration logic separate from the UI. The `utils/` folder contains shared helper code. `App.tsx` brings the main application interface together.

## Run Locally

### Prerequisites

- Node.js (use a current supported LTS release)
- npm (installed with Node.js)
- A Google Gemini API key
- Git (to clone the repository)

You can get Node.js from the [official Node.js website](https://nodejs.org/en/download/).

### 1. Clone the repository

Open Command Prompt or the VS Code terminal:

```bash
git clone https://github.com/PrajeetDesai/SpendWISE.git
cd SpendWISE
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the Gemini API key

Create a file named `.env.local` in the project's root folder (the same folder as `package.json`).

Add the variable used by the original project instructions:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Replace `your_gemini_api_key` with your own key from [Google AI Studio](https://aistudio.google.com/app/apikey).

**Keep your API key private.** Do not paste it into source code, screenshots, messages, or commit it to GitHub. Confirm `.env.local` is ignored by Git before committing. The original repository instructions use `GEMINI_API_KEY`; keep that variable name unless the application code is deliberately updated to use another one.

### 4. Start the application

```bash
npm run dev
```

Vite will print a local address in the terminal. Open that address in your browser. The usual default is:

```text
http://localhost:5173
```

If port 5173 is already in use, Vite may select another available port. Use the exact address printed in the terminal.

### 5. Stop the application

Return to the terminal and press:

```text
Ctrl + C
```

## Run in Visual Studio Code

1. Open VS Code.
2. Select **File → Open Folder** and choose the `SpendWISE` folder.
3. Open the integrated terminal using **Terminal → New Terminal**.
4. Run `npm install`.
5. Create `.env.local` in the project root and add your Gemini API key.
6. Run `npm run dev`.
7. Open the local URL shown in the terminal.

## Useful Development Commands

The existing README confirms `npm run dev` as the local start command. This project uses Vite, whose standard projects commonly provide the following additional scripts. Check the `scripts` section of `package.json` before running them.

```bash
# Start the local development server
npm run dev

# Create an optimized production build, if the build script is present
npm run build

# Preview the production build locally, if the preview script is present
npm run preview
```

To see all scripts configured for this project, run:

```bash
npm run
```

## Gemini API Key and Security

The Gemini API key is needed for the AI-powered insight feature. Keep local credentials out of version control.

For a public production deployment, do not rely on a secret stored in frontend code or exposed in a browser bundle. A safer architecture is to send AI requests through a backend service that keeps the API key on the server and applies appropriate access controls. Review Google's API-key security guidance before deploying.

## Deployment

Vite can create a production build for static hosting.

1. Check that `package.json` contains a `build` script.
2. Run `npm run build`.
3. The standard Vite output folder is `dist/`.
4. Deploy the generated static files to a hosting provider that supports Vite/static sites.

The `preview` command is useful for checking a production build locally; it is not intended to be a production web server. Follow the hosting provider's instructions for the final deployment.

**Important:** Configure Gemini access securely for production. Do not publish a private API key in the frontend bundle or in a public repository.

## Troubleshooting

| Problem | What to check |
|---|---|
| `npm` is not recognized | Install Node.js, reopen the terminal, and check `node -v` and `npm -v`. |
| `npm install` fails | Check your network connection and the error message. Confirm that you are in the folder containing `package.json`. |
| `npm run dev` is missing | Run `npm run` and check the scripts listed in `package.json`. |
| The app cannot access Gemini | Confirm `.env.local` is in the project root, the variable is named `GEMINI_API_KEY`, and the key is valid. Restart the dev server after changing environment variables. |
| The browser shows a blank page | Check the terminal and browser developer console for errors. |
| Port 5173 is busy | Open the alternate local URL printed by Vite, or stop the process using the occupied port. |

## Future Scope

Possible improvements for future versions include:

- Add clearer expense categories, filters, and date-based views if they are not already available.
- Expand analytics with monthly comparisons, category trends, and spending summaries.
- Improve AI insights with clear explanations and user-controlled time ranges.
- Add downloadable report formats and customizable export options.
- Add tests for expense calculations, data handling, and Gemini service calls.
- Add a secure backend for Gemini requests and better key management.
- Consider user accounts and secure cloud synchronization if multi-device access is required.
- Improve accessibility, mobile responsiveness, and performance.
- Add deployment automation and clear release instructions.

These are potential enhancements, not claims that the features are already implemented.

## Useful Documentation

- [Google AI Studio — Get started](https://aistudio.google.com/docs)
- [Google Gemini API keys](https://aistudio.google.com/app/apikey)
- [Vite — Getting started](https://vite.dev/guide/)
- [Vite — Deploying a static site](https://vite.dev/guide/static-deploy.html)
- [Node.js — Downloads](https://nodejs.org/en/download/)
- [npm — Install Node.js and npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm/)

---

**Original Google AI Studio app link:** Add or retain the app's share link here if you want readers to open the project in AI Studio.

**Repository:** https://github.com/PrajeetDesai/SpendWISE
