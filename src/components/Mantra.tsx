import {labels} from '../labels';
import * as React from 'react';
import { opacityTransitionTime, mantrasInterval } from '../constants';
const texts = labels.prayers;
interface Props {
    quickEnough: boolean;
    hint: string;
    includeDefaults: boolean;
}

export function Mantra({quickEnough, hint, includeDefaults}: Props) {
    const messages = hint ? (includeDefaults ? [hint, ...texts] : [hint]) : texts;
    const [visible, setVisible] = React.useState(false);
    const [index, setIndex] = React.useState(0);

    React.useEffect(() => {
        if (!quickEnough) return;
        const timer = window.setInterval(() => setVisible(value => !value), mantrasInterval);
        return () => window.clearInterval(timer);
    }, [quickEnough]);

    const hasShown = React.useRef(false);
    React.useEffect(() => {
        if (visible) hasShown.current = true;
        if (visible || !hasShown.current) return;
        const timer = window.setTimeout(() => {
            setIndex(value => (value + 1) % messages.length);
        }, opacityTransitionTime);
        return () => window.clearTimeout(timer);
    }, [visible, messages.length]);

    return <div className="DialogOverlay">
        <div className={visible && quickEnough ? 'DialogContent' : 'DialogContent Invisible'}>
            {messages[index]}
        </div>
    </div>;
}
