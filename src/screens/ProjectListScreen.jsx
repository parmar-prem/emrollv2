import { useState, useMemo } from 'react';
import Icon from '../components/ui/Icon';
import PillButton from '../components/ui/PillButton';
import TypeBadge from '../components/ui/TypeBadge';
import ProjectStatusPill from '../components/ui/ProjectStatusPill';
import AvatarStack from '../components/ui/AvatarStack';
import FilterChip from '../components/ui/FilterChip';
import SimpleSelect from '../components/ui/SimpleSelect';
import RowMenu from '../components/ui/RowMenu';
import { PROJECTS } from '../data/projects';

const ProjectListScreen = ({ onOpenProject, onCreateProject }) => {
  const [search, setSearch]   = useState('');
  const [clientF, setClientF] = useState('All Clients');
  const [typeF, setTypeF]     = useState('All');
  const [statusF, setStatusF] = useState('All');
  const [page, setPage]       = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortBy, setSortBy]   = useState({ key: 'name', dir: 'asc' });

  const allClients = useMemo(
    () => ['All Clients', ...new Set(PROJECTS.map((p) => p.client))],
    []
  );

  const filtered = useMemo(() => {
    let rows = PROJECTS.slice();
    if (search.trim()) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (p) => p.name.toLowerCase().includes(q) || p.client.toLowerCase().includes(q)
      );
    }
    if (clientF !== 'All Clients') rows = rows.filter((p) => p.client === clientF);
    if (typeF !== 'All')           rows = rows.filter((p) => p.type === typeF);
    if (statusF !== 'All')         rows = rows.filter((p) => p.status === statusF);
    rows.sort((a, b) => {
      const va = a[sortBy.key], vb = b[sortBy.key];
      if (va < vb) return sortBy.dir === 'asc' ? -1 : 1;
      if (va > vb) return sortBy.dir === 'asc' ? 1 : -1;
      return 0;
    });
    return rows;
  }, [search, clientF, typeF, statusF, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  const setSort = (k) =>
    setSortBy((s) =>
      s.key === k ? { key: k, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key: k, dir: 'asc' }
    );

  const activeFilters = [
    clientF !== 'All Clients' && { key: 'client', label: clientF, clear: () => setClientF('All Clients') },
    typeF !== 'All'           && { key: 'type',   label: typeF,   clear: () => setTypeF('All') },
    statusF !== 'All'         && { key: 'status', label: statusF, clear: () => setStatusF('All') },
  ].filter(Boolean);

  const clearAll = () => {
    setClientF('All Clients');
    setTypeF('All');
    setStatusF('All');
    setSearch('');
  };

  return (
    <div>
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-[48px] display-tight text-near">Projects</h1>
          <div className="text-[14px] text-slate-muted mt-2">{PROJECTS.length} Projects</div>
        </div>
        <PillButton variant="primary" size="md" onClick={onCreateProject}>
          <Icon name="plus" className="w-4 h-4" /> Create Project
        </PillButton>
      </div>

      <div className="flex items-center gap-3 flex-wrap mb-3">
        <div className="flex items-center gap-2 h-10 px-3 rounded-lg border border-border bg-white w-[340px]">
          <Icon name="search" className="w-4 h-4 text-slate-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by project name…"
            className="bg-transparent outline-none text-[14px] flex-1 placeholder:text-slate-muted"
          />
        </div>
        <SimpleSelect label="Client" value={clientF} options={allClients} onChange={setClientF} />
        <SimpleSelect label="Type"   value={typeF}   options={['All', 'Hourly', 'Fixed']} onChange={setTypeF} />
        <SimpleSelect label="Status" value={statusF} options={['All', 'Active', 'On Hold', 'Completed']} onChange={setStatusF} />
        {activeFilters.length > 0 && (
          <button onClick={clearAll} className="ulink text-[13px] text-slate-mid hover:text-near">
            Clear Filters
          </button>
        )}
      </div>

      {activeFilters.length > 0 && (
        <div className="flex items-center gap-2 mb-4">
          {activeFilters.map((f) => (
            <FilterChip key={f.key} onRemove={f.clear}>{f.label}</FilterChip>
          ))}
        </div>
      )}

      <div className="rounded-2xl border border-border bg-white overflow-hidden">
        <div className="grid grid-cols-[2.4fr_1.6fr_0.9fr_1.1fr_1.1fr_1.1fr_1.4fr_1fr_60px] gap-4 px-6 py-3 border-b border-hairline bg-stone/30">
          <SortHead k="name"   sortBy={sortBy} onSort={setSort}>Project</SortHead>
          <SortHead k="client" sortBy={sortBy} onSort={setSort}>Client</SortHead>
          <SortHead k="type"   sortBy={sortBy} onSort={setSort}>Type</SortHead>
          <SortHead k="status" sortBy={sortBy} onSort={setSort}>Status</SortHead>
          <SortHead k="start"  sortBy={sortBy} onSort={setSort}>Start</SortHead>
          <SortHead k="end"    sortBy={sortBy} onSort={setSort}>End</SortHead>
          <div className="mono-label text-slate-muted">Team</div>
          <SortHead k="hours" sortBy={sortBy} onSort={setSort} align="right">Approved Hrs</SortHead>
          <div />
        </div>

        {visible.map((p) => (
          <ProjectRow
            key={p.id}
            project={p}
            onClick={() => onOpenProject && onOpenProject(p)}
          />
        ))}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        pageSize={pageSize}
        total={filtered.length}
        onPageChange={setPage}
        onPageSizeChange={(ps) => { setPageSize(ps); setPage(1); }}
      />
    </div>
  );
};

const SortHead = ({ k, children, sortBy, onSort, align }) => (
  <button
    onClick={() => onSort(k)}
    className={`sortable mono-label text-slate-muted flex items-center gap-1 ${align === 'right' ? 'justify-end' : ''}`}
  >
    <span>{children}</span>
    <Icon
      name="sort"
      className={`sort-glyph w-3 h-3 ${sortBy.key === k ? 'text-near' : 'text-hairline'}`}
    />
  </button>
);

const ProjectRow = ({ project: p, onClick }) => (
  <div
    className="grid grid-cols-[2.4fr_1.6fr_0.9fr_1.1fr_1.1fr_1.1fr_1.4fr_1fr_60px] gap-4 items-center px-6 py-3.5 border-b border-hairline last:border-b-0 hover:bg-stone/40 transition-colors cursor-pointer"
    onClick={onClick}
  >
    <div className="min-w-0">
      <div className="text-[14px] text-near truncate">{p.name}</div>
      <div className="text-[12px] text-slate-muted truncate">{p.client}</div>
    </div>
    <div className="text-[14px] text-ink truncate">{p.client}</div>
    <div><TypeBadge type={p.type} /></div>
    <div><ProjectStatusPill status={p.status} /></div>
    <div className="text-[14px] text-ink font-mono">{p.start}</div>
    <div className="text-[14px] text-ink font-mono">{p.end}</div>
    <div><AvatarStack names={p.team} max={4} size={26} /></div>
    <div className="text-right">
      <span className="text-[14px] text-near font-mono">
        {p.type === 'Hourly' ? `${p.hours}h` : '—'}
      </span>
    </div>
    <div className="flex justify-end" onClick={(e) => e.stopPropagation()}>
      <RowMenu actions={['View', 'Edit', 'Archive']} />
    </div>
  </div>
);

const Pagination = ({ page, totalPages, pageSize, total, onPageChange, onPageSizeChange }) => (
  <div className="flex items-center justify-between mt-5">
    <div className="mono-label text-slate-muted">
      Showing {total === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total} projects
    </div>
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="mono-label text-slate-muted">Per page</span>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="bg-transparent text-[13px] text-near outline-none cursor-pointer pr-1"
        >
          <option value={20}>20</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="w-8 h-8 grid place-items-center rounded-full border border-border text-slate-mid hover:border-near hover:text-near disabled:opacity-40"
        >
          <Icon name="chevron-left" className="w-3.5 h-3.5" />
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => onPageChange(i + 1)}
            className={`w-8 h-8 grid place-items-center rounded-full text-[13px] ${
              page === i + 1 ? 'bg-near text-white' : 'text-slate-mid hover:text-near'
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => onPageChange((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="w-8 h-8 grid place-items-center rounded-full border border-border text-slate-mid hover:border-near hover:text-near disabled:opacity-40"
        >
          <Icon name="chevron-right" className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </div>
);

export default ProjectListScreen;
