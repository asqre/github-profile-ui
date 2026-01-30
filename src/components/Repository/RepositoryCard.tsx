import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import CallSplitIcon from '@mui/icons-material/CallSplit';
import { GitHubRepo } from '../../types/github';

interface RepositoryCardProps {
  repo: GitHubRepo;
}

const RepositoryCard = ({ repo }: RepositoryCardProps) => {
  const languageColors: { [key: string]: string } = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Python: '#3572A5',
    Java: '#b07219',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Go: '#00ADD8',
    Rust: '#dea584',
    Ruby: '#701516',
    PHP: '#4F5D95',
  };

  return (
    <Card 
      sx={{ 
        mb: 2, 
        border: '1px solid #d0d7de',
        boxShadow: 'none',
        '&:hover': {
          borderColor: '#0969da',
        },
        transition: 'border-color 0.2s',
      }}
    >
      <CardContent>
        <Typography 
          variant="h6" 
          component="a"
          href={repo.html_url}
          target="_blank"
          sx={{ 
            fontSize: '16px',
            fontWeight: 600,
            color: '#0969da',
            textDecoration: 'none',
            '&:hover': {
              textDecoration: 'underline',
            },
            mb: 1,
            display: 'block',
          }}
        >
          {repo.name}
        </Typography>

        {repo.description && (
          <Typography 
            variant="body2" 
            sx={{ color: '#656d76', mb: 2, fontSize: '14px' }}
          >
            {repo.description}
          </Typography>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          {repo.language && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  bgcolor: languageColors[repo.language] || '#858585',
                }}
              />
              <Typography variant="caption" sx={{ fontSize: '12px', color: '#656d76' }}>
                {repo.language}
              </Typography>
            </Box>
          )}

          {repo.stargazers_count > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <StarBorderIcon sx={{ fontSize: 16, color: '#656d76' }} />
              <Typography variant="caption" sx={{ fontSize: '12px', color: '#656d76' }}>
                {repo.stargazers_count}
              </Typography>
            </Box>
          )}

          {repo.forks_count > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <CallSplitIcon sx={{ fontSize: 16, color: '#656d76' }} />
              <Typography variant="caption" sx={{ fontSize: '12px', color: '#656d76' }}>
                {repo.forks_count}
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default RepositoryCard;
