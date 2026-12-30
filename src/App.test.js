import { render, screen, within, fireEvent } from '@testing-library/react';
import App from './App';
import ResumeData from './components/Resume/Resume.json';
import ProjectData from './components/Projects/Projects.json';

const getSection = id => document.getElementById(id);

test('shows every section with its heading', () => {
  render(<App />);

  expect(within(getSection('hero')).getByRole('heading', { name: 'Clement Ip' })).toBeInTheDocument();
  expect(within(getSection('about')).getByRole('heading', { name: 'About Me' })).toBeInTheDocument();
  expect(within(getSection('resume')).getByRole('heading', { name: 'Resumé' })).toBeInTheDocument();
  expect(within(getSection('projects')).getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
  expect(within(getSection('contact')).getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
});

test('highlights a menu item when it is clicked', () => {
  render(<App />);
  const menu = within(screen.getByRole('navigation'));

  ['About', 'Resumé', 'Projects', 'Contact'].forEach(name => {
    fireEvent.click(menu.getByText(name));

    const highlighted = document.querySelectorAll('.nav-menu a.active');
    expect(highlighted).toHaveLength(1);
    expect(highlighted[0]).toHaveTextContent(name);
  });
});

test('lists every job and project from the JSON files', () => {
  render(<App />);
  const headingsIn = id => within(getSection(id)).getAllByRole('heading').map(heading => heading.textContent);

  expect(headingsIn('resume')).toEqual(expect.arrayContaining(ResumeData.workExperience.map(job => job.position)));
  expect(headingsIn('projects')).toEqual(expect.arrayContaining(ProjectData.items.map(project => project.name)));
});
