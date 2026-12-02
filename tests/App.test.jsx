import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App.jsx';

describe('App', () => {
  it('renders headline', () => {
    render(<App/>);

    expect(screen.getByRole("heading").textContent).toMatch(/headLiNe/i);

    // check if App components renders headline
  });
});