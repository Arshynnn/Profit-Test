import { useState, useEffect, useMemo } from 'react';
import { Layout, Typography } from 'antd';
import AppealsTable from './components/AppealsTable';
import AppealsMap from './components/AppealsMap';
import AppealDetailModal from './components/AppealDetailModal';
import Filters from './components/ui/Filters/Filters';
import ThemeToggle from './components/ui/Theme/ThemeToggle';
import Loading from './components/ui/Loading/Loading';
import './App.css';

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  const [appeals, setAppeals] = useState([]);
  const [modalAppeal, setModalAppeal] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data.json')
      .then(response => response.json())
      .then(data => {
        setAppeals(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Ошибка загрузки данных:', error);
        setLoading(false);
      });
  }, []);

  const filteredAppeals = useMemo(() => {
    let filtered = [...appeals];

    if (statusFilter !== 'all') {
      filtered = filtered.filter(appeal => appeal.status === statusFilter);
    }

    if (searchText) {
      filtered = filtered.filter(appeal =>
        appeal.category.toLowerCase().includes(searchText.toLowerCase()) ||
        appeal.address.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    return filtered;
  }, [appeals, statusFilter, searchText]);

  const handleAppealTableClick = (appeal) => {
    setModalAppeal(appeal);
  };

  const handleOpenModal = (appeal) => {
    setModalAppeal(appeal);
  };

  const handleModalClose = () => {
    setModalAppeal(null);
  };

  return (
    <Layout className="layout">
      <Header className="app-header">
        <div className="header-content">
          <Title level={2} className="app-title">
            Обращения граждан
          </Title>
          <ThemeToggle />
        </div>
      </Header>
      <Content className="app-content">
        {loading ? (
          <Loading />
        ) : (
          <>
            <div className="split-container">
              <div className="left-panel">
                <div className="floating-filters">
                  <Filters
                    statusFilter={statusFilter}
                    setStatusFilter={setStatusFilter}
                    searchText={searchText}
                    setSearchText={setSearchText}
                  />
                </div>
                <AppealsMap
                  appeals={filteredAppeals}
                  onViewDetailsClick={handleOpenModal}
                />
              </div>
              <div className="right-panel">
                <AppealsTable
                  appeals={filteredAppeals}
                  onAppealClick={handleAppealTableClick}
                />
              </div>
            </div>

            <AppealDetailModal
              appeal={modalAppeal}
              onClose={handleModalClose}
            />
          </>
        )}
      </Content>
    </Layout>
  );
}

export default App;