import axios from 'axios';
import { GitHubUser, GitHubRepo } from '../types/github';

const GITHUB_API_BASE = import.meta.env.VITE_GITHUB_API_BASE;

export const fetchUserProfile = async (username: string): Promise<GitHubUser> => {
  try {
    const response = await axios.get<GitHubUser>(`${GITHUB_API_BASE}/users/${username}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    throw error;
  }
};

export const fetchUserRepos = async (username: string): Promise<GitHubRepo[]> => {
  try {
    const response = await axios.get<GitHubRepo[]>(
      `${GITHUB_API_BASE}/users/${username}/repos`,
      {
        params: {
          sort: 'updated',
          per_page: 20,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching user repos:', error);
    throw error;
  }
};
