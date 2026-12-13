import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import { useStore } from '../hooks/useStore';
import { PRAYERS } from '../lib/prayer';

// Sakina-inspired additions (approved preview 2026-12-13, same design):
// "adhan was X minutes ago" + iqama countdown, sajda verses collection,
// zakat calculator. Ideas only — Sakina has no licence; original code.

export function AdhanAgo({ times, now }) {
  const { L, pick } = useLang();
  const [iqamaMins, setIqamaMins] = useStore('iqamaMins', 15);
  const past = PRAYERS.filter((p) => times[p.id] <= now);
  const current = past[past.length - 1];
  if (!current) return null;
  const minsAgo = Math.floor((now - times[current.id]) / 60000);
  const iqamaAt = new Date(times[current.id].getTime() + iqamaMins * 60000);
  const iqamaLeft = Math.ceil((iqamaAt - now) / 60000);
  return (
    <div className="rounded-3xl bg-gradient-to-l from-brand-700 to-brand-900 p-4 text-white">
      <p className="text-sm text-white/80">
        🕌 {L(`Adhan of ${pick(current.name)} was ${minsAgo} min ago`, `أذّن ${pick(current.name)} من ${minsAgo} دقيقة`)}
      </p>
      <div className="mt-1 flex items-end justify-between">
        <p className="text-2xl font-extrabold">
          {iqamaLeft > 0
            ? L(`Iqama in ${iqamaLeft} min`, `الإقامة بعد ${iqamaLeft} دقيقة`)
            : L('Iqama time has come', 'حان وقت الإقامة')}
        </p>
        <label className="text-xs text-white/80">
          {L('Iqama after', 'الإقامة بعد')}
          <select value={iqamaMins} onChange={(e) => setIqamaMins(Number(e.target.value))}
            className="ms-1 rounded-lg bg-white/15 px-2 py-1 font-bold text-white">
            {[5, 10, 15, 20, 25, 30].map((m) => <option key={m} value={m} className="text-black">{m} {L('min', 'د')}</option>)}
          </select>
        </label>
      </div>
    </div>
  );
}

const SAJDA = [
  [7, 206, 'الأعراف'], [13, 15, 'الرعد'], [16, 50, 'النحل'], [17, 109, 'الإسراء'],
  [19, 58, 'مريم'], [22, 18, 'الحج'], [22, 77, 'الحج'], [25, 60, 'الفرقان'],
  [27, 26, 'النمل'], [32, 15, 'السجدة'], [38, 24, 'ص'], [41, 38, 'فصلت'],
  [53, 62, 'النجم'], [84, 21, 'الانشقاق'], [96, 19, 'العلق'],
];

export function SajdaVerses() {
  const { L } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <div className="card !p-3">
      <button className="flex w-full items-center justify-between text-start font-extrabold" onClick={() => setOpen(!open)}>
        <span>🤲 {L('Sajda verses — all in one place', 'آيات السجدة — كلها في مكان واحد')}</span>
        <span>{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {SAJDA.map(([s, a, name]) => (
            <Link key={`${s}-${a}`} to={`/prayer/quran/${s}`}
              className="rounded-xl bg-gold-400/15 px-2 py-2 text-center text-sm font-bold text-gold-700 dark:text-gold-300">
              {name} <span className="tabular">{a}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function ZakatCalculator() {
  const { L } = useLang();
  const [money, setMoney] = useState('');
  const [gold, setGold] = useState('');
  const [debts, setDebts] = useState('');
  const total = (Number(money) || 0) + (Number(gold) || 0) - (Number(debts) || 0);
  const zakat = Math.max(0, total) * 0.025;
  const field = (label, value, set) => (
    <label className="block text-sm font-bold">{label}
      <input type="number" min="0" className="input mt-1" value={value} onChange={(e) => set(e.target.value)} placeholder="0" />
    </label>
  );
  return (
    <div className="card space-y-2">
      <p className="font-extrabold">💰 {L('Zakat calculator', 'حاسبة الزكاة')}</p>
      {field(L('Cash & savings', 'النقود والمدخرات'), money, setMoney)}
      {field(L('Gold & silver value', 'قيمة الذهب والفضة'), gold, setGold)}
      {field(L('Debts owed', 'الديون المستحقة'), debts, setDebts)}
      <p className="rounded-2xl bg-brand-700 p-3 text-center text-lg font-extrabold text-white">
        {L('Zakat due (2.5%)', 'الزكاة المستحقة (2.5٪)')}: <span className="tabular">{zakat.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
      </p>
      <p className="muted text-xs">{L('On wealth held a full lunar year above nisab. Confirm with a scholar for your case.', 'على مال حال عليه الحول وبلغ النصاب. تأكد من عالم لحالتك.')}</p>
    </div>
  );
}
