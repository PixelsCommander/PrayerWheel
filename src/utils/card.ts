export async function downloadCard(message: string) {
    const wheel = new Image();
    wheel.src = '/images/preview.webp';
    await wheel.decode();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    canvas.width = 1080;
    ctx.font = '44px Georgia, serif';
    const lines: string[] = [];
    let line = '';
    for (const char of Array.from(message.replace(/\s+/g, ' '))) {
        if (ctx.measureText(line + char).width > 940) {
            const split = line.lastIndexOf(' ') > 0 ? line.lastIndexOf(' ') : line.length;
            lines.push(line.slice(0, split));
            line = line.slice(split).trimStart();
        }
        line += char;
    }
    lines.push(line);
    canvas.height = 880 + lines.length * 64;
    ctx.fillStyle = '#201b17';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(wheel, 0, 0, 1080, 810);
    ctx.textAlign = 'center';
    ctx.font = '44px Georgia, serif';
    ctx.fillStyle = '#ffe2a5';
    lines.forEach((text, i) => ctx.fillText(text, 540, 790 + i * 64, 940));
    ctx.font = '28px sans-serif';
    ctx.fillText('karmawheel.org', 540, canvas.height - 44);
    const link = document.createElement('a');
    link.download = 'karma-wheel.png';
    link.href = canvas.toDataURL();
    link.click();
}
