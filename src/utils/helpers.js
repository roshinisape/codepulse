// src/utils/helpers.js

export function suggestCareerPath(skill) {
  if (!skill) return null;
  
  const normalizedSkill = skill.trim().toLowerCase();

  const paths = {
    'javascript': 'Frontend Developer / Full Stack Engineer',
    'python': 'Backend Developer / Data Scientist',
    'react': 'Frontend Engineer',
    'node': 'Backend Engineer',
    'java': 'Enterprise Backend Developer',
    'sql': 'Data Analyst / Database Administrator',
    'rust': 'Systems Programmer / Web3 Developer',
    'go': 'Cloud / Backend Engineer',
    'c++': 'Game Developer / Systems Engineer',
    'html': 'Web Designer / UI Developer',
    'css': 'UI/UX Developer'
  };

  // Find exact or partial match
  for (const [key, value] of Object.entries(paths)) {
    if (normalizedSkill.includes(key)) {
      return value;
    }
  }

  // Default suggestion
  return 'Software Engineer / Tech Enthusiast';
}
