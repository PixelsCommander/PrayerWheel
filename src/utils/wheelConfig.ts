export interface WheelConfig {
    hint: string;
    includeDefaults: boolean;
}

export const hintLimit = 250;
export const defaultConfig: WheelConfig = {hint: '', includeDefaults: false};

export function normalizeConfig({hint, includeDefaults}: WheelConfig): WheelConfig {
    const message = Array.from(hint.trim()).slice(0, hintLimit).join('').trim();
    return message ? {hint: message, includeDefaults} : defaultConfig;
}

export function readConfig(search: string): WheelConfig {
    const params = new URLSearchParams(search);
    return normalizeConfig({
        hint: params.get('hint') || '',
        includeDefaults: params.get('includeDefaults') === '1',
    });
}

export function wheelUrl(config: WheelConfig, href = window.location.href): string {
    const url = new URL(href);
    const {hint, includeDefaults} = normalizeConfig(config);
    url.searchParams.delete('hint');
    url.searchParams.delete('includeDefaults');
    if (hint) url.searchParams.set('hint', hint);
    if (includeDefaults) url.searchParams.set('includeDefaults', '1');
    return url.href;
}
