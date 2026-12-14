import { describe, expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('Project showcase app', () => {
  test('renders the initial projects', () => {
    render(<App />);

    expect(screen.getByText('My Calculator')).toBeInTheDocument();
    expect(screen.getByText('Plantsy')).toBeInTheDocument();
  });

  test('filters projects as the user types', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('textbox', { name: /search projects/i }), 'plantsy');

    expect(screen.getByText('Plantsy')).toBeInTheDocument();
    expect(screen.queryByText('My Calculator')).not.toBeInTheDocument();
  });

  test('shows an empty state when no projects match', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole('textbox', { name: /search projects/i }), 'not found');

    expect(screen.getByText(/no projects found matching/i)).toBeInTheDocument();
  });

  test('adds a project and clears the form', async () => {
    const user = userEvent.setup();
    render(<App />);

    const titleInput = screen.getByRole('textbox', { name: 'Title' });
    const descriptionInput = screen.getByRole('textbox', { name: 'Description' });

    await user.type(titleInput, 'Nairobi Tech Hub');
    await user.type(descriptionInput, 'A community event portal.');
    await user.click(screen.getByRole('button', { name: 'Add Project' }));

    expect(screen.getByText('Nairobi Tech Hub')).toBeInTheDocument();
    expect(screen.getByText('A community event portal.')).toBeInTheDocument();
    expect(titleInput).toHaveValue('');
    expect(descriptionInput).toHaveValue('');
  });

  test('deletes a project', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Delete Plantsy' }));

    expect(screen.queryByText('Plantsy')).not.toBeInTheDocument();
    expect(screen.getByText('My Calculator')).toBeInTheDocument();
  });
});
