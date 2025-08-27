import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import MuiNavbar from './components/MuiNavbar';
import MuiFooter from './components/MuiFooter';
import MuiHomePage from './pages/MuiHomePage';
import MuiServicesPage from './pages/MuiServicesPage';
import MuiAboutPage from './pages/MuiAboutPage';
import MuiContactPage from './pages/MuiContactPage';
import { muiTheme } from './theme/muiTheme';

function App() {
  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <MuiNavbar />
          <main style={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={<MuiHomePage />} />
              <Route path="/services" element={<MuiServicesPage />} />
              <Route path="/about" element={<MuiAboutPage />} />
              <Route path="/contact" element={<MuiContactPage />} />
            </Routes>
          </main>
          <MuiFooter />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;