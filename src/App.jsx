import DataEntry from './pages/DataEntry';
import Reports from './pages/Reports';
import Analytics from './pages/Analytics';
import Compliance from './pages/Compliance';

<Routes>
  <Route path="/" element={<Login />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/data-entry" element={<DataEntry />} />
  <Route path="/reports" element={<Reports />} />
  <Route path="/analytics" element={<Analytics />} />
  <Route path="/compliance" element={<Compliance />} />
</Routes>
