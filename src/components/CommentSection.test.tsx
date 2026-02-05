import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CommentSection } from './CommentSection';
import { AppProvider } from '../context/AppContext';

const renderWithProvider = (ui: React.ReactElement) => {
  return render(<AppProvider>{ui}</AppProvider>);
};

describe('CommentSection', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders comment section with title', () => {
    renderWithProvider(<CommentSection characterId="1" />);
    expect(screen.getByText(/Comments/)).toBeInTheDocument();
  });

  it('renders empty state when no comments', () => {
    renderWithProvider(<CommentSection characterId="1" />);
    expect(screen.getByText('No comments yet. Be the first to comment!')).toBeInTheDocument();
  });

  it('renders comment form', () => {
    renderWithProvider(<CommentSection characterId="1" />);
    expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Write a comment...')).toBeInTheDocument();
    expect(screen.getByText('Send')).toBeInTheDocument();
  });

  it('adds a comment when form is submitted', () => {
    renderWithProvider(<CommentSection characterId="1" />);

    const nameInput = screen.getByPlaceholderText('Your name');
    const commentInput = screen.getByPlaceholderText('Write a comment...');
    const submitButton = screen.getByText('Send');

    fireEvent.change(nameInput, { target: { value: 'John' } });
    fireEvent.change(commentInput, { target: { value: 'Great character!' } });
    fireEvent.click(submitButton);

    expect(screen.getByText('John')).toBeInTheDocument();
    expect(screen.getByText('Great character!')).toBeInTheDocument();
  });

  it('clears comment input after submission', () => {
    renderWithProvider(<CommentSection characterId="1" />);

    const nameInput = screen.getByPlaceholderText('Your name') as HTMLInputElement;
    const commentInput = screen.getByPlaceholderText('Write a comment...') as HTMLInputElement;
    const submitButton = screen.getByText('Send');

    fireEvent.change(nameInput, { target: { value: 'John' } });
    fireEvent.change(commentInput, { target: { value: 'Great character!' } });
    fireEvent.click(submitButton);

    expect(commentInput.value).toBe('');
  });

  it('displays comment count', () => {
    renderWithProvider(<CommentSection characterId="1" />);
    expect(screen.getByText('Comments (0)')).toBeInTheDocument();

    const nameInput = screen.getByPlaceholderText('Your name');
    const commentInput = screen.getByPlaceholderText('Write a comment...');
    const submitButton = screen.getByText('Send');

    fireEvent.change(nameInput, { target: { value: 'John' } });
    fireEvent.change(commentInput, { target: { value: 'Test comment' } });
    fireEvent.click(submitButton);

    expect(screen.getByText('Comments (1)')).toBeInTheDocument();
  });
});
