import { useState, useMemo } from 'react';
import Icon from '../components/ui/Icon';
import PillButton from '../components/ui/PillButton';
import CompanyLogo from '../components/ui/CompanyLogo';
import Badge from '../components/ui/Badge';
import StatusDot from '../components/ui/StatusDot';
import FilterChip from '../components/ui/FilterChip';
import SimpleSelect from '../components/ui/SimpleSelect';
import RowMenu from '../components/ui/RowMenu';
import { CLIENTS, COUNTRIES, CURRENCIES } from '../data/clients';

const ClientListScreen = ({ onOpenClient }) => {
  const [search, setSearch]     = useState('');
  const [country, setCountry]   = useState('All Countries');
  const [currency, setCurrency] = useState('All Currencies');
  const [status, setStatus]     = useState('All');
  const [page, setPage]         = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortBy, setSortBy]     = useState({ key: 'name', dir: 'asc' });

  const filtered = useMemo(() => {
    let rows = CLIENTS.slice();
    if (search.trim()) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (c) => c.name.toLowerCase().includes(q) || c.contact.toLowerCase().includes(q)
      );
    }
    if (country !== 'All Countries')   rows = rows.filter((c) => c.country === country);
    if (currency !== 'All Currencies') rows = rows.filter((c) => c.currency === currency);
    if (status !== 'All')              rows = rows.filter((c) => c.status === status);
    rows.sort((a, b) => {
      const va = a[sortBy.key], vb = b[sortBy.key];
      if (va < vb) return sortBy.dir === 'asc' ? -1 : 1;
      if (va > vb) return sortBy.dir === 'asc' ? 1 : -1;
      return 0;
    });
    return rows;
  }, [search, country, currency, status, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  const setSort = (k) =>
    setSortBy((s) =>
      s.key === k ? { key: k, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key: k, dir: 'asc' }
    );

  const activeFilters = [
    country !== 'All Countries'   && { key: 'country',  label: country,  clear: () => setCountry('All Countries') },
    currency !== 'All Currencies' && { key: 'currency', label: currency, clear: () => setCurrency('All Currencies') },
    status !== 'All'              && { key: 'status',   label: status,   clear: () => setStatus('All') },
  ].filter(Boolean);

  const clearAll = () => {
    setCountry('All Countries');
    setCurrency('All Currencies');
    setStatus('All');
    setSearch('');
  };

  return (
    <div>
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-[48px] display-tight text-near">Clients</h1>
          <div className="text-[14px] text-slate-muted mt-2">{CLIENTS.length} Clients</div>
        </div>
        <PillButton variant="primary" size="md">
          <Icon name="plus" className="w-4 h-4" /> Add Client
        </PillButton>
      </div>

      <div className="flex items-center gap-3 flex-wrap mb-3">
        <SearchBox value={search} onChange={setSearch} placeholder="Search by name or company…" />
        <SimpleSelect label="Country"  value={country}  options={COUNTRIES}  onChange={setCountry} />
        <SimpleSelect label="Currency" value={currency} options={CURRENCIES} onChange={setCurrency} />
        <SimpleSelect label="Status"   value={status}   options={['All', 'Active', 'Inactive']} onChange={setStatus} />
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
        <div className="grid grid-cols-[2.2fr_2fr_1.4fr_1fr_0.9fr_0.7fr_1fr_0.9fr_60px] gap-4 px-6 py-3 border-b border-hairline bg-stone/30">
          <SortHead k="name"     sortBy={sortBy} onSort={setSort}>Client</SortHead>
          <SortHead k="email"    sortBy={sortBy} onSort={setSort}>Email</SortHead>
          <SortHead k="phone"    sortBy={sortBy} onSort={setSort}>Phone</SortHead>
          <SortHead k="country"  sortBy={sortBy} onSort={setSort}>Country</SortHead>
          <SortHead k="currency" sortBy={sortBy} onSort={setSort}>Currency</SortHead>
          <div className="mono-label text-slate-muted">GST</div>
          <SortHead k="status"   sortBy={sortBy} onSort={setSort}>Status</SortHead>
          <SortHead k="projects" sortBy={sortBy} onSort={setSort} align="right">Projects</SortHead>
          <div />
        </div>

        {visible.length === 0 ? (
          <ClientEmptyState />
        ) : (
          visible.map((c) => (
            <ClientRow key={c.id} client={c} onClick={() => onOpenClient && onOpenClient(c)} />
          ))
        )}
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

const SearchBox = ({ value, onChange, placeholder }) => (
  <div className="flex items-center gap-2 h-10 px-3 rounded-lg border border-border bg-white w-[340px]">
    <Icon name="search" className="w-4 h-4 text-slate-muted" />
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="bg-transparent outline-none text-[14px] flex-1 placeholder:text-slate-muted"
    />
  </div>
);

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

const ClientRow = ({ client: c, onClick }) => (
  <div
    className="grid grid-cols-[2.2fr_2fr_1.4fr_1fr_0.9fr_0.7fr_1fr_0.9fr_60px] gap-4 items-center px-6 py-3.5 border-b border-hairline last:border-b-0 hover:bg-stone/40 transition-colors cursor-pointer"
    onClick={onClick}
  >
    <div className="flex items-center gap-3 min-w-0">
      <CompanyLogo name={c.name} tone={c.logoTone} size={40} />
      <div className="min-w-0">
        <div className="text-[14px] text-near truncate">{c.name}</div>
        <div className="text-[12px] text-slate-muted truncate">{c.contact}</div>
      </div>
    </div>
    <div className="text-[14px] text-ink truncate">{c.email}</div>
    <div className="text-[14px] text-ink font-mono">{c.phone}</div>
    <div className="text-[14px] text-ink">{c.country}</div>
    <div>
      <span className="mono-label inline-flex items-center px-2 h-[22px] rounded-full border border-hairline text-near">
        {c.currency}
      </span>
    </div>
    <div>
      {c.gst
        ? <Badge tone="green" outline>Yes</Badge>
        : <Badge tone="slate" outline>No</Badge>}
    </div>
    <div><StatusDot status={c.status} /></div>
    <div className="text-right">
      <a
        href="#"
        onClick={(e) => e.stopPropagation()}
        className="ulink text-[14px] text-near"
      >
        {c.projects}
      </a>
    </div>
    <div className="flex justify-end" onClick={(e) => e.stopPropagation()}>
      <RowMenu actions={['Edit', 'View Profile', 'Deactivate']} />
    </div>
  </div>
);

const ClientEmptyState = () => (
  <div className="py-20 px-6 grid place-items-center text-center">
    <svg viewBox="0 0 80 80" className="w-20 h-20 mb-5" fill="none" stroke="#93939f" strokeWidth="1.25">
      <rect x="10" y="18" width="60" height="48" rx="6" />
      <path d="M10 32h60M22 46h12M22 54h20" />
      <circle cx="56" cy="48" r="6" />
    </svg>
    <div className="text-[24px] heading-tight text-near">No clients found</div>
    <div className="text-[16px] text-slate-muted mt-2 max-w-sm">
      Try adjusting your filters or add a new client.
    </div>
    <div className="mt-5">
      <PillButton variant="primary" size="md">
        <Icon name="plus" className="w-4 h-4" /> Add Client
      </PillButton>
    </div>
  </div>
);

const Pagination = ({ page, totalPages, pageSize, total, onPageChange, onPageSizeChange }) => (
  <div className="flex items-center justify-between mt-5">
    <div className="mono-label text-slate-muted">
      Showing {total === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total} clients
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

export default ClientListScreen;
