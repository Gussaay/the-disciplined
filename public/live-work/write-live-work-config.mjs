// Generates public/live-work/config.local.js from the OFFICE_SECRET environment
// variable. Run it before the build. The generated file is gitignored, so the
// secret never lands in the repo; it only exists in the build output.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const secret = process.env.OFFICE_SECRET;
const out = 'public/live-work/config.local.js';

if (!secret) {
    console.warn('[live-work] OFFICE_SECRET is not set; the dashboard will fall back to Telegram.');
    writeFileSync(out, 'window.LIVE_WORK_CONFIG = {};\n');
    process.exit(0);
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(
    out,
    '// generated at build from OFFICE_SECRET; do not commit\n' +
    'window.LIVE_WORK_CONFIG = ' + JSON.stringify({ officeSecret: secret }) + ';\n'
);
console.log('[live-work] wrote ' + out);
