import { useState, useEffect } from 'react';
import { Box, Container, Grid, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import MainContent from './components/MainContent/MainContent';
import { fetchUserProfile, fetchUserRepos } from './services/githubApi';
import { GitHubUser, GitHubRepo } from './types/github';
import './App.css';

const theme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#f6f8fa',
    },
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif',
  },
});

function App() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const username = import.meta.env.VITE_GITHUB_USERNAME;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [userData, reposData] = await Promise.all([
          fetchUserProfile(username),
          fetchUserRepos(username),
        ]);

        setUser(userData);
        setRepos(reposData);
      } catch (err) {
        setError('Failed to fetch GitHub data. Please try again later.');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [username]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f6f8fa' }}>
        <Header />
        
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={3}>
              <Sidebar user={user} loading={loading} error={error} />
            </Grid>
            
            <Grid item xs={12} md={9}>
              {!loading && !error && repos.length > 0 && (
                <MainContent repos={repos} />
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
