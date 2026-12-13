import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

it('renders without crashing', () => {
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});

// JSDOM has no WebGL context. Keep the React shell test independent of Babylon.js.
jest.mock('./ViewPort', () => ({ViewPort: () => null}));
