import {labels} from '../labels';
import * as React from 'react';
import {defaultConfig, hintLimit, normalizeConfig, wheelUrl, WheelConfig} from '../utils/wheelConfig';

interface Props {
    config: WheelConfig;
    onApply: (config: WheelConfig) => void;
    onClose: () => void;
}

export function CustomizeDialog({config, onApply, onClose}: Props) {
    const dialog = React.useRef<HTMLDialogElement>(null);
    const [hint, setHint] = React.useState(config.hint);
    const [includeDefaults, setIncludeDefaults] = React.useState(config.includeDefaults);
    const [status, setStatus] = React.useState('');
    const [qr, setQr] = React.useState({url: '', src: ''});
    const draft = normalizeConfig({hint, includeDefaults});
    const url = wheelUrl(draft, window.location.origin + window.location.pathname);

    React.useEffect(() => {
        const element = dialog.current!;
        element.showModal();
        element.addEventListener('close', onClose);
        return () => {
            element.removeEventListener('close', onClose);
            element.close();
        };
    }, [onClose]);

    async function showQr() {
        try {
            const code = await import('qrcode');
            setQr({url, src: await code.toDataURL(url)});
        } catch {
            setStatus(labels.error);
        }
    }

    async function saveCard() {
        try {
            const card = await import('../utils/card');
            await card.downloadCard(draft.hint);
        } catch {
            setStatus(labels.error);
        }
    }

    async function share() {
        const device = navigator as Navigator & {share?: (data: {url: string}) => Promise<void>};
        if (device.share && window.matchMedia('(pointer: coarse)').matches) {
            try {
                await device.share({url});
                return;
            } catch (error) {
                if (error.name === 'AbortError') return;
            }
        }
        try {
            await navigator.clipboard.writeText(url);
            setStatus(labels.copied);
        } catch {
            setStatus(labels.copy);
        }
    }

    React.useEffect(() => {
        if (status !== labels.copied) return;
        const timer = window.setTimeout(() => setStatus(''), 3000);
        return () => window.clearTimeout(timer);
    }, [status]);

    return <dialog className="CustomizeDialog" ref={dialog} aria-labelledby="customize-title"
                   onClick={event => {
                       if (event.target === event.currentTarget) onClose();
                   }}>
        <div className="CustomizeBody">
            <button className="CloseButton" aria-label={labels.close} onClick={onClose}>×</button>
            <h2 id="customize-title">{labels.settings}</h2>
            <label htmlFor="hint">{labels.message}</label>
            <textarea id="hint" rows={4} value={hint} placeholder={labels.prayers[0]}
                      onChange={event => {
                          setHint(Array.from(event.target.value).slice(0, hintLimit).join(''));
                          setStatus('');
                      }}/>
            <div className="HintCount">{Array.from(hint).length} / {hintLimit}</div>
            <label className="IncludeDefaults">
                <input type="checkbox" checked={includeDefaults} disabled={!draft.hint}
                       onChange={event => {
                           setIncludeDefaults(event.target.checked);
                           setStatus('');
                       }}/>
                {labels.include}
            </label>
            <button className="PreviewButton" disabled={!draft.hint} onClick={() => onApply(draft)}>{labels.preview}</button>
            <button className="ShareButton" disabled={!draft.hint} onClick={share}>{labels.share}</button>
            <div className="ShareInfo" role="status">{status || labels.privacy}</div>
            {status === labels.copy && <input aria-label={labels.copy} readOnly value={url}
                onFocus={event => event.target.select()} onClick={event => event.currentTarget.select()}/>}
            {draft.hint && <>
                <div className="ShareOptions">
                    <button onClick={showQr}>{labels.qr}</button>
                    <button onClick={saveCard}>{labels.card}</button>
                </div>
                {qr.url === url && <img className="ShareCode" src={qr.src} alt={labels.qr}/>}
            </>}
            <button className="RestoreButton" onClick={() => onApply(defaultConfig)}>{labels.reset}</button>
        </div>
    </dialog>;
}
