import { useCountUp } from '../hooks/useCountUp';
import type { Stat } from '../types';
import { Reveal } from './Reveal';

function StatItem({ stat }: { stat: Stat }) {
  const { ref, value } = useCountUp(stat.value);

  return (
    <div className="flex flex-col items-center gap-1 py-8">
      <span ref={ref} className="font-display text-4xl font-semibold text-ice sm:text-5xl">
        {value}
        <span className="text-gradient">{stat.suffix}</span>
      </span>
      <span className="text-sm text-sage">{stat.label}</span>
    </div>
  );
}

export function StatsBand({ stats }: { stats: Stat[] }) {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        <div className="glass grid grid-cols-2 divide-line rounded-3xl border border-line lg:grid-cols-4 lg:divide-x">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}