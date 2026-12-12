const ITEMS = [
  'Арбитраж',
  'Корпоративное право',
  'Налоги',
  'Банкротство',
  'Интеллектуальная собственность',
  'Семейное право',
  'Недвижимость',
  'Миграционное право',
];

export function Marquee() {
  return (
    <div className="marquee relative mt-24 overflow-hidden border-y border-line bg-ink-2/60 py-5">
      <div className="marquee-track flex w-max items-center gap-10">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i} className="flex items-center gap-10 text-sm font-semibold uppercase tracking-[0.25em] text-sage">
            {item}
            <span className="text-jade">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}