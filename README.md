# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/c45f8c0f-fbc5-479c-b577-719dab5699de

## 🚀 Local Development Setup

### Prerequisites

Before you begin, make sure you have the following installed:
- **Node.js** (version 18 or higher recommended) - [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** or **bun**

### Quick Start Guide

1. **Navigate to the project directory**
   ```sh
   cd bill-watch-chronicles-10391cdf-main
   ```

2. **Install dependencies**
   ```sh
   npm install
   ```
   (or `yarn install` / `bun install` if you prefer)

3. **Start the development server**
   ```sh
   npm run dev
   ```

4. **Open your browser**
   - The development server will start on **http://localhost:8080**
   - The app will automatically reload when you make changes to the code

### Available Scripts

- `npm run dev` - Start the development server (runs on port 8080)
- `npm run build` - Build the project for production
- `npm run build:dev` - Build the project in development mode
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code issues

### Project Structure

- `src/` - Source code directory
  - `components/` - React components
  - `pages/` - Page components
  - `contexts/` - React context providers
  - `hooks/` - Custom React hooks
  - `integrations/supabase/` - Supabase client configuration
- `public/` - Static assets
- `supabase/` - Supabase configuration and migrations

### Backend Configuration

This project uses **Supabase** for backend services (authentication, database). The Supabase credentials are already configured in `src/integrations/supabase/client.ts`. No additional environment variables are needed for local development.

### Troubleshooting

**Port already in use?**
- The default port is 8080. If it's occupied, you can change it in `vite.config.ts` or kill the process using that port.

**Dependencies installation fails?**
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again
- Make sure you're using Node.js version 18 or higher

**Build errors?**
- Run `npm run lint` to check for code issues
- Make sure all dependencies are installed correctly

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/c45f8c0f-fbc5-479c-b577-719dab5699de) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/c45f8c0f-fbc5-479c-b577-719dab5699de) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
