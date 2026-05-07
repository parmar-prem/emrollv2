import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import DashboardScreen from './screens/DashboardScreen';
import ClientListScreen from './screens/ClientListScreen';
import ClientProfileScreen from './screens/ClientProfileScreen';
import ProjectListScreen from './screens/ProjectListScreen';
import ProjectDetailScreen from './screens/ProjectDetailScreen';
import CreateProjectModal from './modals/CreateProjectModal';
import PlaceholderScreen from './screens/PlaceholderScreen';
import { NAV_GROUPS } from './data/nav';
import { CLIENTS } from './data/clients';
import { PROJECT_DETAIL } from './data/projects';

const App = () => {
  const [collapsed, setCollapsed]             = useState(false);
  const [active, setActive]                   = useState('dashboard');
  const [view, setView]                       = useState('list');
  const [selectedClient, setSelectedClient]   = useState(CLIENTS[0]);
  const [selectedProject, setSelectedProject] = useState(PROJECT_DETAIL);
  const [projectType]                         = useState(PROJECT_DETAIL.type);
  const [modalOpen, setModalOpen]             = useState(false);

  const sidebarWidth = collapsed ? 64 : 240;

  const onNavClick = (id) => {
    setActive(id);
    setView('list');
  };

  const openClient = (client) => {
    setSelectedClient(client);
    setView('detail');
  };

  const openProject = (project) => {
    setSelectedProject(project || PROJECT_DETAIL);
    setView('detail');
  };

  const crumbs = buildCrumbs(active, view, selectedClient, selectedProject, setView);

  return (
    <div className="min-h-screen">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        active={active}
        setActive={onNavClick}
      />
      <TopBar sidebarWidth={sidebarWidth} crumbs={crumbs} />

      <main
        className="pt-[64px] transition-[padding-left] duration-200"
        style={{ paddingLeft: sidebarWidth }}
      >
        <div className="px-10 py-10">
          <ScreenRouter
            active={active}
            view={view}
            selectedClient={selectedClient}
            selectedProject={selectedProject}
            projectType={projectType}
            openClient={openClient}
            openProject={openProject}
            goBack={() => setView('list')}
            onCreateProject={() => setModalOpen(true)}
            onEditProject={() => setModalOpen(true)}
          />
        </div>
      </main>

      <CreateProjectModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={() => {}}
      />
    </div>
  );
};

const ScreenRouter = ({
  active, view, selectedClient, selectedProject, projectType,
  openClient, openProject, goBack, onCreateProject, onEditProject,
}) => {
  if (active === 'dashboard') return <DashboardScreen />;

  if (active === 'clients' && view === 'list')
    return <ClientListScreen onOpenClient={openClient} />;

  if (active === 'clients' && view === 'detail')
    return <ClientProfileScreen client={selectedClient} onBack={goBack} />;

  if (active === 'projects' && view === 'list')
    return <ProjectListScreen onOpenProject={openProject} onCreateProject={onCreateProject} />;

  if (active === 'projects' && view === 'detail')
    return (
      <ProjectDetailScreen
        project={selectedProject}
        projectType={projectType}
        onBack={goBack}
        onEditProject={onEditProject}
      />
    );

  const navItem = NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === active);
  return <PlaceholderScreen navItem={navItem} />;
};

function buildCrumbs(active, view, selectedClient, selectedProject, setView) {
  if (active === 'clients' && view === 'list')
    return [{ label: 'Clients', active: true }];

  if (active === 'clients' && view === 'detail')
    return [
      { label: 'Clients', onClick: () => setView('list') },
      { label: selectedClient.name, active: true },
    ];

  if (active === 'projects' && view === 'list')
    return [{ label: 'Projects', active: true }];

  if (active === 'projects' && view === 'detail')
    return [
      { label: 'Projects', onClick: () => setView('list') },
      { label: selectedProject.name, active: true },
    ];

  const navItem = NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === active);
  return [{ label: navItem?.label || 'Dashboard', active: true }];
}

export default App;
