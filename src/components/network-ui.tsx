import { useState } from 'react';
import { Activity, Banknote, Building2, Check, Clock3, MapPin, Settings, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Area, AreaChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Agency, ATM } from '@/types/network';
import { getATMStats } from '@/data/agencies';
import { useNetworkStore } from '@/store/network-store';

const statusColor = (s: string) => s === 'operational' ? 'var(--green)' : s === 'maintenance' ? 'var(--amber)' : 'var(--red)';
const statusLabel = (s: string) => s === 'operational' ? 'Operacional' : s === 'maintenance' ? 'Manutenção' : 'Fora de serviço';
const healthData = Array.from({ length: 24 }, (_, i) => ({ hour: `${i}:00`, value: [89,91,90,93,94,94,96,95,93,92,94,95,96,95,94,93,94,92,91,93,94,94,92,92][i] }));

export function HealthPanel({ stats }: { stats: { atms: number; operational: number } }) { 
  return <div className="glass absolute bottom-6 right-2 z-10 hidden w-[200px] rounded-[12px] p-3 sm:right-4 lg:right-6 xl:block">
    <div className="flex items-center justify-between">
      <span className="text-[9px] uppercase tracking-[.15em] text-[#68737e]">Saúde da rede</span>
      <Activity size={12} className="text-[var(--pink)]"/>
    </div>
    <div className="mt-3 flex items-center gap-2">
      <div className="relative flex h-12 w-12 items-center justify-center rounded-full" style={{ background: 'conic-gradient(var(--pink) 92%, #eadde4 0)' }}>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-semibold">92%</div>
      </div>
      <div>
        <div className="text-[11px] font-medium">Disponibilidade</div>
        <div className="mt-0.5 text-[9px] text-[#7d8994]">{stats.operational} / {stats.atms}</div>
      </div>
    </div>
    <div className="mt-3 h-10">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={healthData}>
          <defs>
            <linearGradient id="health" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BD0059" stopOpacity=".25"/>
              <stop offset="100%" stopColor="#BD0059" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e5e7eb', fontSize: 9 }}/>
          <Area type="monotone" dataKey="value" stroke="#BD0059" fill="url(#health)" strokeWidth={1.5}/>
        </AreaChart>
      </ResponsiveContainer>
    </div>
    <div className="mt-1 text-[8px] text-[#7d8994]">Últimas 24h</div>
  </div>;
}
function ATMCard({ atm, initiallyOpen = false }: { atm: ATM; initiallyOpen?: boolean }) { 
  const [open, setOpen] = useState(initiallyOpen); 
  return <motion.div layout className="border-b border-[var(--line)] py-3 last:border-0">
    <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-left">
      <div className="flex min-w-0 items-center gap-2">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: statusColor(atm.status) }}/>
        <span className="truncate text-xs font-semibold">{atm.id}</span>
        <span className="hidden truncate text-[10px] text-[#7c8791] sm:inline">{statusLabel(atm.status)}</span>
      </div>
      <span className="shrink-0 text-[11px] text-[#7c8791]">{open ? '−' : '+'}</span>
    </button>
    <AnimatePresence>
      {open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
        <div className="grid grid-cols-2 gap-2 gap-y-3 pt-3 text-[9px] sm:grid-cols-3 sm:text-[10px]">
          <div>
            <span className="block text-[#7b8792]">Levantamentos</span>
            <span className={atm.withdrawalAvailable ? 'text-[var(--green)]' : 'text-[var(--red)]'}>{atm.withdrawalAvailable ? 'Disponível' : 'Indisponível'}</span>
          </div>
          <div>
            <span className="block text-[#7b8792]">Depósitos</span>
            <span className={atm.depositAvailable ? 'text-[var(--green)]' : 'text-[var(--red)]'}>{atm.depositAvailable ? 'Disponível' : 'Indisponível'}</span>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <span className="block text-[#7b8792]">Atualizado</span>
            <span className="text-[#4f5a64]">{atm.lastUpdated.replace('min ago', 'min atrás')}</span>
          </div>
        </div>
        {atm.maintenanceMessage && <div className="mt-3 rounded-md bg-[#fff4df] px-2 py-2 text-[9px] text-[var(--amber)] sm:text-[10px]">{atm.status === 'maintenance' ? 'Manutenção programada' : 'Temporariamente indisponível'}</div>}
      </motion.div>}
    </AnimatePresence>
  </motion.div>;
}
export function AgencySidebar({ agency }: { agency: Agency }) { 
  const { closeSidebar, selectedATMId } = useNetworkStore(); 
  const stats = getATMStats(agency); 
  return <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 250 }} className="glass absolute bottom-0 right-0 top-0 z-40 w-full overflow-y-auto border-l border-[var(--line)] p-4 pt-16 sm:p-5 sm:pt-20 sm:w-[410px] lg:p-6 lg:pt-24">
    <div className="absolute right-3 top-3 sm:right-5 sm:top-5">
      <button aria-label="Fechar painel da agência" onClick={closeSidebar} className="rounded-lg border border-[var(--line)] p-2 text-[#7d8893] hover:border-[var(--pink)] hover:text-[var(--pink)]">
        <X size={16}/>
      </button>
    </div>
    <div className="border-b border-[var(--line)] pb-4 sm:pb-5">
      <div className="mb-2 flex items-center gap-2 text-[9px] uppercase tracking-[.15em] text-[#7d8791] sm:mb-3">
        <Building2 size={12} className="shrink-0 sm:h-[13px] sm:w-[13px]"/> Perfil da agência
      </div>
      <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{agency.name}</h1>
      <div className="mt-2 flex items-center gap-2 text-[11px] sm:mt-3 sm:text-xs" style={{ color: statusColor(agency.status) }}>
        <span className="h-1.5 w-1.5 shrink-0 rounded-full"/> 
        <span className="truncate">{statusLabel(agency.status)}</span>
        <span className="ml-2 shrink-0 text-[#7c8791]">{agency.id}</span>
      </div>
      <div className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-[#68737e] sm:mt-4 sm:text-xs">
        <MapPin size={13} className="mt-0.5 shrink-0 text-[var(--pink)] sm:h-[14px] sm:w-[14px]"/>
        <span className="break-words">{agency.address}</span>
      </div>
    </div>
    <section className="border-b border-[var(--line)] py-4 sm:py-5">
      <SectionTitle title="Horário de funcionamento" icon={<Clock3 size={13} className="shrink-0 sm:h-[14px] sm:w-[14px]"/>}/>
      <div className="space-y-2 text-[11px] sm:text-xs">
        <Row label="Segunda — Sexta" value={agency.openingHours.weekdays}/>
        <Row label="Sábado" value={agency.openingHours.saturday}/>
        <Row label="Domingo" value="Encerrado"/>
      </div>
    </section>
    <section className="border-b border-[var(--line)] py-4 sm:py-5">
      <SectionTitle title="Serviços" icon={<Settings size={13} className="shrink-0 sm:h-[14px] sm:w-[14px]"/>}/>
      <div className="grid grid-cols-2 gap-2">
        {agency.services.map(s => <div key={s.name} className="rounded-lg border border-[var(--line)] bg-[#fbfbfc] p-2 sm:p-3">
          <div className="truncate text-[11px] sm:text-xs">{({ ATM: 'ATM', Deposits: 'Depósitos', Withdrawals: 'Levantamentos', Transfers: 'Transferências', 'Customer Service': 'Atendimento' } as Record<string, string>)[s.name] || s.name}</div>
          <div className="mt-1 flex items-center gap-1 text-[9px] sm:text-[10px]" style={{ color: s.status === 'available' ? 'var(--green)' : 'var(--red)' }}>
            <Check size={10} className="shrink-0 sm:h-[11px] sm:w-[11px]"/>
            {s.status === 'available' ? 'Disponível' : 'Indisponível'}
          </div>
        </div>)}
      </div>
    </section>
    <section className="py-4 sm:py-5">
      <div className="mb-2 flex flex-col items-start justify-between gap-1 sm:mb-3 sm:flex-row sm:items-end">
        <SectionTitle title="ATMs" icon={<Banknote size={13} className="shrink-0 sm:h-[14px] sm:w-[14px]"/>}/>
        <span className="text-[11px] text-[#7d8994] sm:text-xs">{stats.total} no total</span>
      </div>
      <div className="mb-3 flex flex-wrap gap-2 text-[9px] sm:gap-3 sm:text-[10px]">
        <span className="text-[var(--green)]">{stats.operational} Disp.</span>
        <span className="text-[var(--amber)]">{stats.maintenance} Manutenção</span>
        <span className="text-[var(--red)]">{stats.offline} Offline</span>
      </div>
      {agency.atms.map(atm => <ATMCard key={atm.id} atm={atm} initiallyOpen={atm.id === selectedATMId}/>)}
    </section>
    <div className="mt-2 border-t border-[var(--line)] pt-3 text-[8px] uppercase tracking-[.12em] text-[#89939c] sm:mt-3 sm:pt-4 sm:text-[9px]">Protótipo • Dados fictícios</div>
  </motion.aside>;
}
function SectionTitle({ title, icon }: { title: string; icon: React.ReactNode }) { 
  return <div className="mb-3 flex items-center gap-2 text-[9px] uppercase tracking-[.16em] text-[#7c8791] sm:mb-4">{icon}{title}</div>;
}

function Row({ label, value }: { label: string; value: string }) { 
  return <div className="flex justify-between"><span className="text-[#7d8994]">{label}</span><span className="text-[#4f5a64]">{value}</span></div>;
}
