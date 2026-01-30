import { Box, Typography, Grid } from '@mui/material';
import RepositoryCard from './RepositoryCard';
import { GitHubRepo } from '../../types/github';

interface RepositoryListProps {
  repos: GitHubRepo[];
}

const RepositoryList = ({ repos }: RepositoryListProps) => {
  const popularRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontSize: '16px', fontWeight: 600 }}>
          Popular repositories
        </Typography>
        <Typography 
          variant="body2" 
          sx={{ 
            color: '#0969da', 
            cursor: 'pointer',
            '&:hover': { textDecoration: 'underline' }
          }}
        >
          Customize your pins
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {popularRepos.map((repo) => (
          <Grid item xs={12} md={6} key={repo.id}>
            <RepositoryCard repo={repo} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default RepositoryList;
