import { useState } from 'react';
import Icon from '../components/ui/Icon';
import PillButton from '../components/ui/PillButton';
import CompanyLogo from '../components/ui/CompanyLogo';
import Badge from '../components/ui/Badge';
import ProfileProjectsTab from './client/ProfileProjectsTab';
import ProfileInvoicesTab from './client/ProfileInvoicesTab';
import ProfileActivityTab from './client/ProfileActivityTab';

const TABS = ['Projects', 'Invoices', 'Activity'];

const ClientProfileScreen = ({ client, onBack }) => {
  const [tab, setTab] = useState('Projects');

  return (
    <div>
      <div className="flex items-end justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-9 h-9 grid place-items-center rounded-full border border-hairline text-slate-mid hover:border-near hover:text-near"
          >
            <Icon name="chevron-left" className="w-4 h-4" />
          </button>
          <div>
            <div className="mono-label text-slate-muted mb-1.5">Client Profile</div>
            <h1 className="text-[40px] display-tight text-near">{client.name}</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <PillButton variant="outline" size="md">
            <Icon name="external" className="w-4 h-4" /> View Site
          </PillButton>
          <PillButton variant="primary" size="md">
            <Icon name="plus" className="w-4 h-4" /> Add Project
          </PillButton>
        </div>
      </div>

      <div className="grid grid-cols-[300px_1fr] gap-8">
        <ClientInfoCard client={client} />

        <div>
          <TabBar tabs={TABS} activeTab={tab} onTabChange={setTab} />
          {tab === 'Projects'  && <ProfileProjectsTab />}
          {tab === 'Invoices'  && <ProfileInvoicesTab />}
          {tab === 'Activity'  && <ProfileActivityTab />}
        </div>
      </div>
    </div>
  );
};

const ClientInfoCard = ({ client }) => (
  <div className="rounded-2xl border border-border p-6" style={{ background: '#eeece7' }}>
    <CompanyLogo name={client.name} tone={client.logoTone} size={80} />
    <div className="mt-5 text-[24px] heading-tight text-near">{client.name}</div>
    <div className="text-[16px] text-near mt-1">{client.contact}</div>

    <div className="mt-3 space-y-1.5">
      <div className="text-[14px] text-slate-mid break-all">{client.email}</div>
      <div className="text-[14px] text-slate-mid font-mono">{client.phone}</div>
    </div>

    <div className="my-5 border-t border-hairline" />

    <div className="grid grid-cols-2 gap-4">
      <div>
        <div className="mono-label text-slate-mid mb-1">Country</div>
        <div className="text-[14px] text-near">{client.country}</div>
      </div>
      <div>
        <div className="mono-label text-slate-mid mb-1">Currency</div>
        <div className="text-[14px] text-near font-mono">{client.currency}</div>
      </div>
    </div>

    {client.gst && (
      <div className="mt-5 rounded-lg border border-hairline bg-white p-3.5">
        <div className="mono-label text-slate-mid mb-1.5">GST Details</div>
        <div className="space-y-1.5">
          <div>
            <div className="text-[11px] text-slate-muted font-mono uppercase tracking-wide">GST Number</div>
            <div className="text-[13px] text-near font-mono">29AAACR4849R1ZL</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-muted font-mono uppercase tracking-wide">PAN</div>
            <div className="text-[13px] text-near font-mono">AAACR4849R</div>
          </div>
        </div>
      </div>
    )}

    <div className="mt-5">
      <div className="mono-label text-slate-mid mb-1.5">Status</div>
      <span
        className={`inline-flex items-center gap-2 h-7 px-3 rounded-full text-[12px] mono-label ${
          client.status === 'Active' ? 'bg-green-wash text-green' : 'bg-stone text-slate-mid'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            client.status === 'Active' ? 'bg-green' : 'bg-slate-mid'
          }`}
        />
        {client.status}
      </span>
    </div>

    <div className="my-5 border-t border-hairline" />

    <PillButton variant="primary" size="md" className="w-full justify-center">
      Edit Client
    </PillButton>
    <div className="text-center mt-3">
      <a href="#" className="ulink text-[13px] text-slate-mid hover:text-near">Deactivate</a>
    </div>
  </div>
);

const TabBar = ({ tabs, activeTab, onTabChange }) => (
  <div className="flex items-center gap-7 border-b border-hairline mb-6">
    {tabs.map((t) => (
      <button
        key={t}
        onClick={() => onTabChange(t)}
        className={`relative pb-3 text-[14px] transition-colors ${
          activeTab === t ? 'text-near' : 'text-slate-muted hover:text-near'
        }`}
      >
        {t}
        {activeTab === t && (
          <span className="absolute -bottom-px left-0 right-0 h-[2px] bg-near" />
        )}
      </button>
    ))}
  </div>
);

export default ClientProfileScreen;
