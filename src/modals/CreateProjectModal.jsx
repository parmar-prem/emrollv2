import { useState } from 'react';
import Modal from '../components/ui/Modal';
import Icon from '../components/ui/Icon';
import Avatar from '../components/ui/Avatar';
import PillButton from '../components/ui/PillButton';
import Field from '../components/ui/Field';
import { CLIENTS } from '../data/clients';
import { ALL_EMPLOYEES } from '../data/projects';

const CreateProjectModal = ({ open, onClose, onCreate }) => {
  const [name, setName]               = useState('');
  const [client, setClient]           = useState('');
  const [type, setType]               = useState('Hourly');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate]     = useState('2026-05-15');
  const [endDate, setEndDate]         = useState('2026-09-30');
  const [currency, setCurrency]       = useState('INR');
  const [status, setStatus]           = useState('Active');
  const [employees, setEmployees]     = useState(['Sarah Khanna', 'Marcus Liu', 'Priya Vasudev']);
  const [rates, setRates]             = useState({ 'Sarah Khanna': '4200', 'Marcus Liu': '3800', 'Priya Vasudev': '3600' });
  const [verticals, setVerticals]     = useState({ Design: '1800000', Development: '4200000', Testing: '900000', Management: '600000' });
  const [employeeOpen, setEmployeeOpen] = useState(false);
  const [clientOpen, setClientOpen]     = useState(false);
  const [clientSearch, setClientSearch] = useState('');

  const toggleEmployee = (n) => {
    setEmployees((es) => {
      if (es.includes(n)) {
        const next = es.filter((x) => x !== n);
        const r = { ...rates };
        delete r[n];
        setRates(r);
        return next;
      }
      setRates((r) => ({ ...r, [n]: '3000' }));
      return [...es, n];
    });
  };

  const filteredClients = CLIENTS.map((c) => c.name).filter((n) =>
    n.toLowerCase().includes(clientSearch.toLowerCase())
  );

  return (
    <Modal open={open} onClose={onClose} width={760}>
      <ModalHeader onClose={onClose} />

      <div className="px-7 py-6 overflow-y-auto nice-scroll" style={{ maxHeight: 'calc(90vh - 200px)' }}>
        <div className="grid grid-cols-2 gap-x-5 gap-y-5">
          <Field label="Project Name" full>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Acme Mobile App Redesign"
              className="form-input"
            />
          </Field>

          <Field label="Client" full>
            <ClientDropdown
              value={client}
              open={clientOpen}
              setOpen={setClientOpen}
              search={clientSearch}
              setSearch={setClientSearch}
              clients={filteredClients}
              onSelect={(n) => { setClient(n); setClientOpen(false); setClientSearch(''); }}
            />
          </Field>

          <Field label="Project Type" full>
            <ProjectTypeToggle type={type} setType={setType} />
          </Field>

          <Field label="Description" full>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short scope & objectives…"
              className="form-input resize-none leading-relaxed"
            />
          </Field>

          <Field label="Start Date">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="form-input font-mono"
            />
          </Field>
          <Field label="End Date">
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="form-input font-mono"
            />
          </Field>

          <Field label="Currency">
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="form-input">
              {['INR', 'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'MXN', 'AED'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Status">
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="form-input">
              {['Active', 'On Hold', 'Completed'].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>

          {type === 'Hourly' && (
            <Field label="Assign Employees" full>
              <EmployeeDropdown
                employees={employees}
                rates={rates}
                open={employeeOpen}
                setOpen={setEmployeeOpen}
                onToggle={toggleEmployee}
                onRateChange={(n, v) => setRates((r) => ({ ...r, [n]: v }))}
              />
            </Field>
          )}

          {type === 'Fixed' && (
            <Field label="Cost Breakdown" full>
              <CostBreakdown verticals={verticals} setVerticals={setVerticals} />
            </Field>
          )}
        </div>
      </div>

      <ModalFooter
        onClose={onClose}
        onCreate={() => { onCreate && onCreate({ name, client, type }); onClose && onClose(); }}
      />
    </Modal>
  );
};

const ModalHeader = ({ onClose }) => (
  <div className="flex items-center justify-between px-7 pt-7 pb-5 border-b border-hairline">
    <div>
      <div className="mono-label text-slate-muted mb-1">New project</div>
      <h2 className="text-[24px] heading-tight text-near">Create Project</h2>
    </div>
    <button
      onClick={onClose}
      className="w-9 h-9 grid place-items-center rounded-full hover:bg-stone text-slate-mid"
    >
      <Icon name="x" className="w-4 h-4" />
    </button>
  </div>
);

const ModalFooter = ({ onClose, onCreate }) => (
  <div className="px-7 py-5 border-t border-hairline">
    <PillButton variant="primary" size="md" className="w-full justify-center" onClick={onCreate}>
      Create Project
    </PillButton>
    <div className="text-center mt-3">
      <button onClick={onClose} className="ulink text-[13px] text-slate-mid hover:text-near">
        Cancel
      </button>
    </div>
  </div>
);

const ClientDropdown = ({ value, open, setOpen, search, setSearch, clients, onSelect }) => (
  <div className="relative">
    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      className="form-input flex items-center justify-between text-left"
    >
      <span className={value ? 'text-ink' : 'text-slate-muted'}>{value || 'Select a client…'}</span>
      <Icon name="chevron-right" className="w-3.5 h-3.5 rotate-90 text-slate-muted" />
    </button>
    {open && (
      <>
        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
        <div className="absolute left-0 right-0 top-[44px] z-50 rounded-lg border border-border bg-white shadow-sm">
          <div className="p-2 border-b border-hairline">
            <div className="flex items-center gap-2 h-8 px-2.5 rounded-md border border-hairline">
              <Icon name="search" className="w-3.5 h-3.5 text-slate-muted" />
              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search clients…"
                className="bg-transparent outline-none text-[13px] flex-1"
              />
            </div>
          </div>
          <div className="max-h-48 overflow-y-auto nice-scroll py-1">
            {clients.map((n) => (
              <button
                key={n}
                onClick={() => onSelect(n)}
                className={`block w-full text-left px-4 py-2 text-[13px] ${
                  value === n ? 'text-near bg-stone/50' : 'text-ink hover:bg-stone/40'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </>
    )}
  </div>
);

const ProjectTypeToggle = ({ type, setType }) => (
  <>
    <div className="inline-flex rounded-pill border border-hairline p-0.5">
      {['Hourly', 'Fixed Cost'].map((opt) => {
        const val = opt === 'Fixed Cost' ? 'Fixed' : opt;
        const isActive = type === val;
        return (
          <button
            key={opt}
            onClick={() => setType(val)}
            className={`h-9 px-5 rounded-pill text-[13px] transition-colors ${
              isActive ? 'bg-near text-white' : 'text-slate-mid hover:text-near'
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
    <div className="mt-2.5 flex items-center gap-3 px-3 py-2 rounded-md bg-coral/5 border-l-[3px] border-coral text-[12px] text-near">
      <Icon name="bell" className="w-3.5 h-3.5 text-coral shrink-0" stroke="#ff7759" />
      <span>
        <span className="text-coral">Note:</span> Project type cannot be changed after creation.
      </span>
    </div>
  </>
);

const EmployeeDropdown = ({ employees, rates, open, setOpen, onToggle, onRateChange }) => (
  <div>
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="form-input flex items-center justify-between text-left"
      >
        <span className={employees.length ? 'text-ink' : 'text-slate-muted'}>
          {employees.length ? `${employees.length} selected` : 'Select employees…'}
        </span>
        <Icon name="chevron-right" className="w-3.5 h-3.5 rotate-90 text-slate-muted" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 right-0 top-[44px] z-50 rounded-lg border border-border bg-white shadow-sm max-h-56 overflow-y-auto nice-scroll py-1">
            {ALL_EMPLOYEES.map((n) => {
              const sel = employees.includes(n);
              return (
                <button
                  key={n}
                  onClick={() => onToggle(n)}
                  className={`flex items-center gap-3 w-full text-left px-4 py-2 text-[13px] hover:bg-stone/40 ${sel ? 'text-near' : 'text-ink'}`}
                >
                  <span
                    className={`w-4 h-4 rounded border ${sel ? 'bg-near border-near' : 'border-hairline'} grid place-items-center`}
                  >
                    {sel && <Icon name="check" className="w-3 h-3" stroke="#ffffff" />}
                  </span>
                  <Avatar name={n} size={22} />
                  <span>{n}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>

    {employees.length > 0 && (
      <div className="mt-3 rounded-lg border border-hairline overflow-hidden">
        {employees.map((n, i) => (
          <div
            key={n}
            className={`grid grid-cols-[1fr_180px] gap-4 items-center px-4 py-3 ${
              i < employees.length - 1 ? 'border-b border-hairline' : ''
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Avatar name={n} size={26} />
              <div className="text-[14px] text-near truncate">{n}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="mono-label text-slate-mid">Hourly Rate</span>
              <div className="flex items-center h-9 px-2.5 rounded-md border border-hairline bg-white flex-1">
                <span className="text-[12px] text-slate-mid font-mono">₹</span>
                <input
                  type="number"
                  value={rates[n] || ''}
                  onChange={(e) => onRateChange(n, e.target.value)}
                  className="bg-transparent outline-none text-[13px] font-mono text-near w-full pl-1"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

const CostBreakdown = ({ verticals, setVerticals }) => (
  <div className="rounded-lg border border-hairline overflow-hidden">
    {Object.entries(verticals).map(([k, v], i) => (
      <div
        key={k}
        className={`grid grid-cols-[1fr_220px] gap-4 items-center px-4 py-3 ${
          i < Object.keys(verticals).length - 1 ? 'border-b border-hairline' : ''
        }`}
      >
        <div className="mono-label text-near">{k}</div>
        <div className="flex items-center h-9 px-2.5 rounded-md border border-hairline bg-white">
          <span className="text-[12px] text-slate-mid font-mono">₹</span>
          <input
            type="number"
            value={v}
            onChange={(e) => setVerticals((vs) => ({ ...vs, [k]: e.target.value }))}
            className="bg-transparent outline-none text-[13px] font-mono text-near w-full pl-1"
          />
        </div>
      </div>
    ))}
  </div>
);

export default CreateProjectModal;
