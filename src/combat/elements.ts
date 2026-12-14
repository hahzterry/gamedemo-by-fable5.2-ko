/** 八种属性，每位角色一种；phys 是无属性（敌人的普通攻击） */
export type Elem = 'phys' | 'blaze' | 'tide' | 'frost' | 'volt' | 'gale' | 'astral' | 'shade' | 'radiance';

export interface ElemInfo {
  name: string; color: string;
  /** 印记自带的效果 */
  mark: string; markDesc: string;
  /** 用这个属性去引爆别的印记时的效果 */
  burst: string; burstDesc: string;
  dot?: number; slow?: number; weaken?: number; defDown?: number; vuln?: number;
}

export const ELEM: Record<Elem, ElemInfo> = {
  phys: { name: 'Physical', color: '#e8e8e8', mark: '', markDesc: '', burst: '', burstDesc: '' },
  blaze: { name: 'Fire', color: '#ff7a2e', mark: 'Burn', markDesc: 'Deals fire damage over time', burst: 'Flare', burstDesc: 'Explodes at the target and spreads to nearby enemies', dot: 0.22 },
  tide: { name: 'Water', color: '#3fa6ff', mark: 'Soaked', markDesc: 'Attack reduced by 20%', burst: 'Surge', burstDesc: 'Knocks enemies back and heals the active hero', weaken: 0.2 },
  frost: { name: 'Frost', color: '#a8e4ff', mark: 'Slow', markDesc: 'Slows movement and attacks', burst: 'Freeze', burstDesc: 'Briefly freezes the target', slow: 0.4 },
  volt: { name: 'Lightning', color: '#ffd23e', mark: 'Shock', markDesc: 'Deals lightning damage over time', burst: 'Chain', burstDesc: 'Lightning jumps between nearby enemies', dot: 0.12 },
  gale: { name: 'Wind', color: '#7df0c8', mark: 'Off balance', markDesc: 'Defense reduced by 25%', burst: 'Vortex', burstDesc: 'Pulls nearby enemies together', defDown: 0.25 },
  astral: { name: 'Astral', color: '#d59bff', mark: 'Eclipse', markDesc: 'Damage taken increased by 10%', burst: 'Starburst', burstDesc: 'Deals heavy single-target damage and restores energy', vuln: 0.1 },
  shade: { name: 'Shadow', color: '#7a6cff', mark: 'Nightmare', markDesc: 'Damage taken increased by 15%', burst: 'Dream Rift', burstDesc: 'Puts the target to sleep and doubles the next hit', vuln: 0.15 },
  radiance: { name: 'Light', color: '#fff3b8', mark: 'Exposed', markDesc: 'Defense reduced by 15%', burst: 'Radiance', burstDesc: 'Deals area damage and boosts party attack', defDown: 0.15 },
};
