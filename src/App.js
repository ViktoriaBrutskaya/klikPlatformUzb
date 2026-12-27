import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LoginPageRouterComponent } from './LoginPageComponents/LoginPageRouter';
import { GroupsPageRouterComponent } from './GroupsPageComponents/GroupsPageRouter';
import { ResidentsPageRouterComponent } from './ResidentsPageComponents/ResidentsPageRouter';
import { AvailableModulesPageRouterComponent } from './ModulesPageComponents/AvailbaleModulesPageRouter';
import { GroupResidentsPageRouterComponent } from './ResidentsPageComponents/GroupsResidentsPageRouter';
import { ClientCardRouterComponent } from './ResumesComponents/ClientCardRouter';
import './App.css';

function App() {
  return (
    <BrowserRouter>
          <Routes>
            <Route path="/" element={<LoginPageRouterComponent />} />
            <Route path="/groups" element={<GroupsPageRouterComponent />} />
            <Route path="/residents" element={<ResidentsPageRouterComponent />} />
            <Route path="/modules" element={<AvailableModulesPageRouterComponent />} />
            <Route path="/groups/residents" element={<GroupResidentsPageRouterComponent />} />
            <Route path="/groups/residents/profile" element={<ClientCardRouterComponent />} />
          </Routes>
    </BrowserRouter>
  );
}

export default App;
