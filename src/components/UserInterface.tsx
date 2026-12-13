import {labels} from '../labels';
import * as React from 'react';
import {Context} from '../Context';
import {mantrasInterval, minMantraSpeed, opacityTransitionTime} from '../constants';
import {readConfig, wheelUrl, WheelConfig} from '../utils/wheelConfig';
import {Mantra} from './Mantra';
import {SwipeIcon} from './SwipeIcon';
import {CustomizeDialog} from './CustomizeDialog';

function Guidance({config, quickEnough}: {config: WheelConfig, quickEnough: boolean}) {
    const [intro, setIntro] = React.useState(Boolean(config.hint));
    const [fading, setFading] = React.useState(false);
    React.useEffect(() => {
        if (!intro) return;
        const fade = window.setTimeout(() => setFading(true), mantrasInterval);
        const finish = window.setTimeout(() => setIntro(false), mantrasInterval + opacityTransitionTime);
        return () => {
            window.clearTimeout(fade);
            window.clearTimeout(finish);
        };
    }, [intro]);

    if (intro) return <div className="DialogOverlay">
        <div className={fading ? 'DialogContent Invisible' : 'DialogContent'}>{config.hint}</div>
    </div>;

    return <>
        <Mantra {...config} quickEnough={quickEnough}/>
        <SwipeIcon/>
    </>;
}

export function UserInterface() {
    const {loaded, speed} = React.useContext(Context);
    const [ready, setReady] = React.useState(false);
    const [editing, setEditing] = React.useState(false);
    const [config, setConfig] = React.useState(() => readConfig(window.location.search));
    const closeDialog = React.useCallback(() => setEditing(false), []);
    const [preview, setPreview] = React.useState(0);

    React.useEffect(() => {
        if (!loaded) return;
        const timer = window.setTimeout(() => setReady(true), 1000);
        return () => window.clearTimeout(timer);
    }, [loaded]);

    function apply(next: WheelConfig) {
        window.history.replaceState(window.history.state, '', wheelUrl(next));
        setConfig(next);
        setPreview(value => value + 1);
        setEditing(false);
    }

    if (!ready) return null;
    return <>
        <Guidance key={preview} config={config} quickEnough={speed > minMantraSpeed}/>
        <button className="CustomizeButton" aria-label={labels.settings}
                aria-haspopup="dialog" onClick={() => setEditing(true)}>
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="7"/>
                <circle cx="12" cy="12" r="3"/>
                {[0,45,90,135,180,225,270,315].map(angle =>
                    <path key={angle} d="M12 5V2" transform={`rotate(${angle} 12 12)`} strokeWidth="3"/>)}
            </svg>
        </button>
        {editing && <CustomizeDialog config={config} onApply={apply} onClose={closeDialog}/>}
    </>;
}
