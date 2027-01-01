import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter/index.css';
import '@fontsource-variable/manrope/index.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/journey.css';
import './styles/paths.css';
import './styles/mentor.css';
import './styles/home.css';
import './styles/pages.css';
import './styles/courses.css';
import './styles/detail.css';
import './styles/shop.css';
import './styles/auth.css';
import './styles/toast.css';
import './styles/stories.css';
import './styles/hiring.css';
import './styles/venues.css';
import './styles/branches.css';
import './styles/guide.css';
import './styles/footer.css';
import './styles/quick.css';
import './styles/backdrop.css';
import { ThemeProvider } from './context/ThemeContext';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
);
