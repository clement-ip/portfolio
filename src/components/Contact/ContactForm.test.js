import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';

const originalId = process.env.REACT_APP_FORMSPREE_URL;

// The form reads its ID when the file loads, so load a fresh copy for each test.
function renderContactForm(formspreeId) {
  process.env.REACT_APP_FORMSPREE_URL = formspreeId;
  let ContactForm;
  jest.isolateModules(() => {
    // Hooks only work if the fresh copy shares this file's React.
    jest.doMock('react', () => React);
    ContactForm = require('./ContactForm').default;
  });
  render(<ContactForm />);
}

afterEach(() => {
  if (originalId === undefined) {
    delete process.env.REACT_APP_FORMSPREE_URL;
  } else {
    process.env.REACT_APP_FORMSPREE_URL = originalId;
  }
});

test('asks for the required fields before sending', async () => {
  renderContactForm('testform');

  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));

  await waitFor(() => expect(screen.getAllByText(/this field is required/i)).toHaveLength(4));
});

test('shows a notice instead of crashing when the form ID is missing', () => {
  renderContactForm('');

  expect(screen.getByText(/contact form is currently unavailable/i)).toBeInTheDocument();
});
