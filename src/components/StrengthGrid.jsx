import React from 'react';
import { Crosshair, Wand2, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

const cardConfigs = [
  {
    bg: 'bg-toon-yellow',
    rotate: 'rotate-1',
    iconRotate: 'rotate-12',
    Icon: Crosshair,
  },
  {
    bg: 'bg-toon-blue',
    rotate: '-rotate-1',
    iconRotate: '-rotate-12',
    Icon: Wrench,
  },
  {
    bg: 'bg-toon-green',
    rotate: 'rotate-2',
    iconRotate: 'rotate-6',
    Icon: Wand2,
  },
];

export default function StrengthGrid({ items, compact = false }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 ${compact ? 'gap-6' : 'gap-10'}`}>
      {items.map((group, index) => {
        const config = cardConfigs[index % cardConfigs.length];
        const Icon = config.Icon;
        const cardClass = `${config.bg} ${compact ? 'p-6' : 'p-8 card-comic'} rounded-3xl border-comic relative shadow-comic transform ${config.rotate} text-toon-dark`;
        const badgeClass = `absolute ${compact ? '-top-4 -right-4 w-12 h-12' : '-top-6 -right-6 w-16 h-16'} bg-white border-comic rounded-full flex items-center justify-center shadow-comic transform ${config.iconRotate} text-toon-dark`;

        const inner = (
          <>
            <div className={badgeClass}>
              <Icon className={compact ? 'w-5 h-5' : 'w-7 h-7'} />
            </div>
            <h4 className={`${compact ? 'text-2xl mb-3' : 'text-3xl mb-4'} font-heading`}>{group.title}</h4>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className={`bg-white ${compact ? 'px-2.5 py-1 text-xs font-black' : 'px-3 py-1.5 text-sm font-extrabold'} border-2 border-toon-dark rounded-xl text-toon-dark shadow-comic-hover`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </>
        );

        if (compact) {
          return (
            <div key={group.title} className={cardClass}>
              {inner}
            </div>
          );
        }

        return (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={cardClass}
          >
            {inner}
          </motion.div>
        );
      })}
    </div>
  );
}
