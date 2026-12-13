import {defaultConfig, readConfig, wheelUrl} from './wheelConfig';

const base = 'https://karmawheel.org/';

it('round trips Unicode, newlines and URL delimiters', () => {
    const config = {hint: 'ཨོཾ 🙏 + мир & peace\n#1?', includeDefaults: true};
    expect(readConfig(new URL(wheelUrl(config, base)).search)).toEqual(config);
});

it('ignores blank messages and removes personalization on reset', () => {
    expect(readConfig('?hint=%20&includeDefaults=1')).toEqual(defaultConfig);
    expect(wheelUrl(defaultConfig, base + '?hint=test&includeDefaults=1&lang=en#top'))
        .toBe(base + '?lang=en#top');
});

it('limits messages without splitting surrogate pairs', () => {
    expect(readConfig('?hint=' + '🙏'.repeat(251))).toEqual({
        hint: '🙏'.repeat(250), includeDefaults: false,
    });
});
