'use client';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Banknote, Building2, ChevronDown, Menu, MapPin, Search } from 'lucide-react';
import Map, { Marker, NavigationControl, useMap } from 'react-map-gl/maplibre';
import { agencies, getNetworkStats } from '@/data/agencies';
import { Agency, ATM, AgencyStatus, ActiveFilter } from '@/types/network';
import { useNetworkStore } from '@/store/network-store';
import { HealthPanel, AgencySidebar } from '../components/network-ui';

const statusColor = (status: AgencyStatus) => status === 'operational' ? 'var(--green)' : status === 'maintenance' ? 'var(--amber)' : 'var(--red)';
const statusLabel = (status: AgencyStatus) => status === 'operational' ? 'Operacional' : status === 'maintenance' ? 'Manutenção' : 'Fora de serviço';
function Count({ value }: { value: number }) { const [n, setN] = useState(0); useEffect(() => { let current = 0; const timer = setInterval(() => { current += Math.max(1, Math.ceil(value / 12)); if (current >= value) { setN(value); clearInterval(timer); } else setN(current); }, 45); return () => clearInterval(timer); }, [value]); return <>{n}</>; }
function Header({ stats }: { stats: ReturnType<typeof getNetworkStats> }) {
  const { searchQuery, setSearch } = useNetworkStore();
  
  return (
    <header className="glass absolute left-2 right-2 top-4 z-20 flex h-auto flex-col gap-2 rounded-[14px] px-3 py-3 sm:left-4 sm:right-4 sm:h-[72px] sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-0 lg:left-6 lg:right-6">
      <div className="flex items-center gap-3 min-w-0">
        {/* Substituição da div "MB" pela Imagem */}
        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[var(--pink)]">
          <Image
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRShUn6VdOvAscKHsAPWKZnS21tLuubU5TMxzcTiIPOZw&s=10"
            alt="Logo Millennium BIM"
            width={36}
            height={36}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="text-[13px] font-semibold tracking-wide">Millennium BIM</div>
          <div className="text-[9px] tracking-[.22em] text-[#7c8792]">REDE PEMBA</div>
        </div>
      </div>
      <div className="hidden items-center gap-2 border-l border-[var(--line)] pl-7 text-[10px] tracking-[.16em] text-[#68737e] lg:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--green)]"/> REDE OPERACIONAL <span className="ml-2 text-[#aab2ba]">/</span> MONITORIZAÇÃO AO VIVO
      </div>
      <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-3">
        <label className="relative flex-1 sm:flex-none">
          <Search size={14} className="absolute left-3 top-2.5 text-[#8c98a4]"/>
          <input
            aria-label="Pesquisar agência ou ATM"
            value={searchQuery}
            onChange={e => setSearch(e.target.value)}
            placeholder="Pesquisar..."
            className="h-9 w-full rounded-lg border border-[var(--line)] bg-white pl-9 pr-3 text-xs outline-none transition focus:border-[var(--pink)] sm:w-40 md:w-48 lg:w-56"
          />
        </label>
        <div className="hidden text-right text-xs sm:block">
          <div className="text-[10px] text-[#8a949e]">Cobertura</div>
          <div className="font-semibold">{stats.operational}/{stats.atms} online</div>
        </div>
        <button aria-label="Abrir menu" className="shrink-0 rounded-lg border border-[var(--line)] p-2 text-[#7d8893] hover:border-[var(--pink)] hover:text-[var(--pink)]">
          <Menu size={16}/>
        </button>
      </div>
    </header>
  );
}
// function Header({ stats }: { stats: ReturnType<typeof getNetworkStats> }) { const { searchQuery, setSearch } = useNetworkStore(); return <header className="glass absolute left-4 right-4 top-4 z-20 flex h-[72px] items-center justify-between rounded-[14px] px-5 lg:left-6 lg:right-6"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--pink)] text-sm font-bold tracking-tighter text-white">MB</div><div><div className="text-[13px] font-semibold tracking-wide">Millennium BIM</div><div className="text-[9px] tracking-[.22em] text-[#7c8792]">REDE PEMBA</div></div></div><div className="hidden items-center gap-2 border-l border-[var(--line)] pl-7 text-[10px] tracking-[.16em] text-[#68737e] lg:flex"><span className="h-1.5 w-1.5 rounded-full bg-[var(--green)]"/> REDE OPERACIONAL <span className="ml-2 text-[#aab2ba]">/</span> MONITORIZAÇÃO AO VIVO</div><div className="flex items-center gap-3"><label className="relative hidden md:block"><Search size={14} className="absolute left-3 top-2.5 text-[#8c98a4]"/><input aria-label="Pesquisar agência ou ATM" value={searchQuery} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar agência ou ATM..." className="h-9 w-56 rounded-lg border border-[var(--line)] bg-white pl-9 pr-3 text-xs outline-none transition focus:border-[var(--pink)]"/></label><div className="hidden text-right sm:block"><div className="text-[10px] text-[#8a949e]">Cobertura</div><div className="text-xs font-semibold">{stats.operational}/{stats.atms} online</div></div><button aria-label="Abrir menu" className="rounded-lg border border-[var(--line)] p-2 text-[#7d8893] hover:border-[var(--pink)] hover:text-[var(--pink)]"><Menu size={16}/></button></div></header>; }
function Summary({ stats }: { stats: ReturnType<typeof getNetworkStats> }) { const items = [['Agências', stats.agencies], ['ATMs', stats.atms], ['Operacionais', stats.operational], ['Manutenção', stats.maintenance], ['Fora de serviço', stats.offline]]; return <div className="glass absolute left-2 top-24 z-10 flex overflow-x-auto rounded-[12px] px-1 py-1 right-2 sm:left-4 sm:right-auto lg:left-6"><div className="flex shrink-0 whitespace-nowrap divide-x divide-[var(--line)]">{items.map(([label, value], i) => <div key={label as string} className="px-1.5 py-2 text-[8px] sm:px-4 sm:text-[9px] min-w-max"><div className="uppercase tracking-[.15em] text-[#7b8792]">{label}</div><div className="mt-1 text-sm font-semibold tracking-tight sm:text-base sm:text-lg" style={{ color: i > 1 ? i === 3 ? 'var(--amber)' : i === 4 ? 'var(--red)' : 'var(--green)' : 'var(--ink)' }}><Count value={value as number}/></div></div>)}</div></div>; }
function Filters() { const { activeFilter, setFilter, viewMode, setViewMode } = useNetworkStore(); const filters: ActiveFilter[] = ['all', 'operational', 'maintenance', 'offline']; const labels = { all: 'Todos', operational: 'Operacionais', maintenance: 'Manutenção', offline: 'Fora de serviço' }; return <div className="glass absolute bottom-6 left-2 z-10 flex flex-wrap items-center gap-1 rounded-[11px] p-1 right-2 sm:left-4 sm:right-auto lg:left-6"><div className="flex flex-wrap gap-0.5">{filters.map(f => <button key={f} onClick={() => setFilter(f)} className={`rounded-md px-2 py-2 text-[9px] transition sm:px-3 sm:text-[10px] ${activeFilter === f ? 'bg-[var(--pink)] text-white' : 'text-[#687581] hover:text-[var(--pink)]'}`}>{labels[f]}</button>)}</div><div className="mx-1 h-5 w-px bg-[var(--line)]"/><button onClick={() => setViewMode(viewMode === 'agencies' ? 'atms' : 'agencies')} className="flex shrink-0 items-center gap-1 rounded-md px-2 py-2 text-[9px] text-[#687581] hover:text-[var(--pink)] sm:gap-1.5 sm:px-3 sm:text-[10px]"><MapPin size={12}/><span className="hidden sm:inline">{viewMode === 'agencies' ? 'Agências' : 'ATMs'}</span><ChevronDown size={11}/></button></div>; }
function SearchResults() { const { searchQuery, selectAgency, selectATM, setSearch } = useNetworkStore(); const results = useMemo(() => { if (!searchQuery.trim()) return []; const q = searchQuery.toLowerCase(); return agencies.flatMap(a => [{ type: 'Agência', name: a.name, sub: a.id, agency: a, atm: null as ATM | null }].filter(x => x.name.toLowerCase().includes(q) || x.sub.toLowerCase().includes(q)).concat(a.atms.filter(t => t.id.toLowerCase().includes(q)).map(t => ({ type: 'ATM', name: t.id, sub: a.name, agency: a, atm: t })))).slice(0, 6); }, [searchQuery]); if (!searchQuery || !results.length) return null; return <div className="glass absolute left-2 right-2 top-32 z-30 max-h-96 overflow-hidden overflow-y-auto rounded-xl sm:left-auto sm:right-4 sm:top-20 sm:w-[280px] lg:right-6"><div className="border-b border-[var(--line)] px-4 py-2 text-[9px] uppercase tracking-[.15em] text-[#7b8792]">Resultados da rede</div>{results.map(r => <button key={r.name} onClick={() => { setSearch(''); selectAgency(r.agency.id); if (r.atm) selectATM(r.atm.id); }} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-[#f7e6ef]"><div className="shrink-0 rounded-md bg-[#f7e6ef] p-2 text-[var(--pink)]">{r.type === 'ATM' ? <Banknote size={14}/> : <Building2 size={14}/>}</div><div className="min-w-0"><div className="truncate text-xs font-medium">{r.name}</div><div className="mt-0.5 truncate text-[10px] text-[#7d8994]">{r.sub}</div></div></button>)}</div>; }
function AgencyMarker({ agency, onClick, selected }: { agency: Agency; onClick: () => void; selected: boolean }) { const { current: map } = useMap(); return <Marker longitude={agency.coordinates[0]} latitude={agency.coordinates[1]} anchor="bottom"><button onClick={() => { map?.flyTo({ center: agency.coordinates, zoom: 14, duration: 900 }); onClick(); }} aria-label={`Selecionar ${agency.name}`} className="group relative flex flex-col items-center"><span className="mb-2 whitespace-nowrap rounded bg-white px-2 py-1 text-[10px] font-medium text-[#343b43] opacity-0 shadow-lg transition group-hover:opacity-100">{agency.name}<br/><span className="text-[#7c8790]">{statusLabel(agency.status)} · {agency.atms.length} ATMs</span></span><span className="absolute -inset-2 animate-ping rounded-full bg-[var(--pink)] opacity-[.12]"/><span className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 bg-white shadow-[0_0_18px_#BD005933] transition group-hover:scale-110 ${selected ? 'scale-125' : ''}`} style={{ borderColor: statusColor(agency.status) }}><Building2 size={15} style={{ color: 'var(--pink)' }}/></span><span className="mt-1 h-2 w-2 rotate-45 border-b border-r bg-white" style={{ borderColor: statusColor(agency.status) }}/></button></Marker>; }
function MapTools() { const { current: map } = useMap(); return <button onClick={() => map?.flyTo({ center: [40.52, -12.973], zoom: 12.6, duration: 900 })} className="glass absolute bottom-6 right-4 z-10 rounded-lg px-3 py-2 text-[10px] font-medium text-[#4f5a64] transition hover:border-[var(--pink)] hover:text-[var(--pink)] lg:right-6" aria-label="Recentrar Pemba">Recentrar Pemba</button>; }
function NetworkMap() { const { activeFilter, viewMode, selectedAgencyId, selectAgency, selectATM } = useNetworkStore(); const visible = agencies.filter(a => activeFilter === 'all' || a.status === activeFilter); return <div className="absolute inset-0 map-grid"><Map initialViewState={{ longitude: 40.52, latitude: -12.973, zoom: 12.6 }} mapStyle="https://tiles.openfreemap.org/styles/bright" attributionControl={false}><NavigationControl position="bottom-right" showCompass={false}/><MapTools/>{viewMode === 'agencies' ? visible.map(a => <AgencyMarker key={a.id} agency={a} selected={a.id === selectedAgencyId} onClick={() => selectAgency(a.id)}/>) : visible.flatMap(a => a.atms.map(t => <Marker key={t.id} longitude={a.coordinates[0] + (Number(t.id.slice(-2)) % 3 - .8) * .0018} latitude={a.coordinates[1] + (Number(t.id.slice(-2)) % 4 - .9) * .0015}><button onClick={() => { selectAgency(a.id); selectATM(t.id); }} className="group" aria-label={`Selecionar ${t.id}`}><span className="block h-5 w-5 rounded-full border-2 bg-white shadow-[0_0_12px_#BD005933] transition group-hover:scale-125" style={{ borderColor: statusColor(t.status) }}/><span className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-white px-2 py-1 text-[9px] text-[#343b43] shadow group-hover:block">{t.id} · {statusLabel(t.status)}</span></button></Marker>))}</Map></div>; }
export default function Home() { const stats = getNetworkStats(); const { selectedAgencyId, sidebarOpen } = useNetworkStore(); const agency = agencies.find(a => a.id === selectedAgencyId); useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') useNetworkStore.getState().closeSidebar(); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, []); return <main className="relative min-h-screen overflow-hidden"><NetworkMap/><Header stats={stats}/><Summary stats={stats}/><SearchResults/><Filters/><HealthPanel stats={stats}/><div className="absolute bottom-2 left-2 right-2 z-10 text-center text-[8px] tracking-[.1em] text-[#66727d] sm:left-1/2 sm:right-auto sm:-translate-x-1/2">PEMBA · MOÇAMBIQUE <span className="mx-2 text-[#aeb5bb]">|</span> <span className="hidden sm:inline">DADOS ATUALIZADOS HÁ 2 MINUTOS</span><span className="sm:hidden">ATUALIZADO HÁ 2 MIN</span></div><AnimatePresence>{sidebarOpen && agency && <AgencySidebar agency={agency}/>}</AnimatePresence></main>; }
