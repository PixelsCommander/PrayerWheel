import english from './english.json';

const root = document.getElementById('root');
const local = root && root.dataset.labels;
export const labels: typeof english = local ? JSON.parse(local) : english;
