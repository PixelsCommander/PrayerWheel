import React from 'react';
import ReactDOM from 'react-dom';
import {act} from 'react-dom/test-utils';
import {Context} from '../Context';
import {UserInterface} from './UserInterface';

it('introduces the shared message, then cycles through it and the default prayers', () => {
    jest.useFakeTimers();
    window.history.replaceState(null, '', '/?hint=Peace&includeDefaults=1');
    const div = document.createElement('div');
    const state = {loaded: true, speed: 0.1, spins: 0, everSpinned: true, autoRotation: true};
    const advance = (ms: number) => act(() => { jest.advanceTimersByTime(ms); });
    try {
        act(() => {
            ReactDOM.render(<Context.Provider value={state}><UserInterface/></Context.Provider>, div);
        });
        advance(1000);
        expect(div.textContent).toContain('Peace');
        expect(div.querySelector('.SwipeIcon')).toBeNull();
        advance(5500);
        expect(div.querySelector('.SwipeIcon')).toBeTruthy();
        advance(5000);
        expect(div.querySelector('.DialogContent:not(.Invisible)')!.textContent).toBe('Peace');
        advance(5000);
        advance(500);
        advance(4500);
        expect(div.querySelector('.DialogContent:not(.Invisible)')!.textContent).toContain('May all beings');
    } finally {
        act(() => { ReactDOM.unmountComponentAtNode(div); });
        window.history.replaceState(null, '', '/');
        jest.useRealTimers();
    }
});
