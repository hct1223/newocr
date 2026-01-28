
import React, { useState, useMemo } from 'react';
import { Page } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import BatchManagement from './pages/BatchManagement';
import BatchDetail from './pages/BatchDetail';
import FileDetail from './pages/FileDetail';
import DocCenter from './pages/DocCenter';
import DocDetail from './pages/DocDetail';
import DataCenter from './pages/DataCenter';
import DatasetManagement from './pages/DatasetManagement';
import DatasetDetail from './pages/DatasetDetail';
import ModelTrainingList from './pages/ModelTrainingList';
import ModelTraining from './pages/ModelTraining';
import IntegrationConfig from './pages/IntegrationConfig';
import SystemSettings from './pages/SystemSettings';
import LabelingWorkspace from './pages/LabelingWorkspace';
import KnowledgeGraphList from './pages/KnowledgeGraphList';
import KnowledgeGraphDetail from './pages/KnowledgeGraphDetail';
import CreateBatchModal from './components/modals/CreateBatchModal';
// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import LogoutSuccessPage from './pages/auth/LogoutSuccessPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Login);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [selectedTrainingId, setSelectedTrainingId] = useState<string | null>(null);
  const [selectedGraphName, setSelectedGraphName] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  const [docDetailReturnPath, setDocDetailReturnPath] = useState<Page>(Page.DocCenter);

  const navigateToBatchDetail = (id: string) => {
    setSelectedBatchId(id);
    setCurrentPage(Page.BatchDetail);
  };

  const navigateToFileDetail = (fileName: string) => {
    setSelectedFileName(fileName);
    setCurrentPage(Page.FileDetail);
  };

  const navigateToDocDetail = (fileName: string, from: Page = Page.DocCenter) => {
    setSelectedFileName(fileName);
    setDocDetailReturnPath(from);
    setCurrentPage(Page.DocDetail);
  };

  const navigateToDatasetDetail = (datasetName: string) => {
    setSelectedFileName(datasetName);
    setCurrentPage(Page.DatasetDetail);
  };

  const navigateToLabeling = (datasetName: string) => {
    setSelectedFileName(datasetName);
    setCurrentPage(Page.Labeling);
  };

  const navigateToTrainingDetail = (taskId: string) => {
    setSelectedTrainingId(taskId);
    setCurrentPage(Page.TrainingDetail);
  };

  const navigateToGraphDetail = (name: string) => {
    setSelectedGraphName(name);
    setCurrentPage(Page.KnowledgeGraphDetail);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage(Page.Dashboard);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage(Page.LogoutSuccess);
  };

  const renderPage = () => {
    if (!isLoggedIn) {
      switch (currentPage) {
        case Page.Login: return <LoginPage onLogin={handleLogin} onRegister={() => setCurrentPage(Page.Register)} onForgot={() => setCurrentPage(Page.ForgotPassword)} />;
        case Page.Register: return <RegisterPage onBackToLogin={() => setCurrentPage(Page.Login)} />;
        case Page.ForgotPassword: return <ForgotPasswordPage onBackToLogin={() => setCurrentPage(Page.Login)} />;
        case Page.LogoutSuccess: return <LogoutSuccessPage onLogin={() => setCurrentPage(Page.Login)} />;
        default: return <LoginPage onLogin={handleLogin} onRegister={() => setCurrentPage(Page.Register)} onForgot={() => setCurrentPage(Page.ForgotPassword)} />;
      }
    }

    switch (currentPage) {
      case Page.Dashboard: return <Dashboard />;
      case Page.Batch: return <BatchManagement onCreateBatch={() => setIsCreateModalOpen(true)} onViewDetail={navigateToBatchDetail} />;
      case Page.BatchDetail: return <BatchDetail batchId={selectedBatchId || '#4020231024'} onBack={() => setCurrentPage(Page.Batch)} onViewFile={navigateToFileDetail} />;
      case Page.FileDetail: return <FileDetail batchId={selectedBatchId || '#40202310'} fileName={selectedFileName || 'INV_20231024_001.pdf'} onBack={() => setCurrentPage(Page.BatchDetail)} />;
      case Page.DocCenter: return <DocCenter onViewDoc={(name) => navigateToDocDetail(name, Page.DocCenter)} />;
      case Page.DocDetail: return <DocDetail fileName={selectedFileName || '采购合同_2023_CN102.pdf'} onBack={() => setCurrentPage(docDetailReturnPath)} />;
      case Page.DataCenter: return <DataCenter onViewDoc={(name) => navigateToDocDetail(name, Page.DataCenter)} />;
      case Page.Dataset: return <DatasetManagement onViewDetail={navigateToDatasetDetail} onLabeling={navigateToLabeling} />;
      case Page.DatasetDetail: return <DatasetDetail datasetName={selectedFileName || 'Finance_Invoice_V2'} onBack={() => setCurrentPage(Page.Dataset)} onStartLabeling={navigateToLabeling} />;
      case Page.Training: return <ModelTrainingList onViewDetail={navigateToTrainingDetail} />;
      case Page.TrainingDetail: return <ModelTraining taskId={selectedTrainingId || 'TRN-20241024-001'} onBack={() => setCurrentPage(Page.Training)} />;
      case Page.KnowledgeGraph: return <KnowledgeGraphList onViewDetail={navigateToGraphDetail} />;
      case Page.KnowledgeGraphDetail: return <KnowledgeGraphDetail graphName={selectedGraphName || '供应商关系图谱'} onBack={() => setCurrentPage(Page.KnowledgeGraph)} />;
      case Page.Integration: return <IntegrationConfig />;
      case Page.Settings: return <SystemSettings />;
      case Page.Labeling: return <LabelingWorkspace datasetName={selectedFileName || 'Contract_Legal_2023'} onBack={() => setCurrentPage(Page.DatasetDetail)} />;
      default: return <Dashboard />;
    }
  };

  const isLabelingMode = currentPage === Page.Labeling;

  if (!isLoggedIn) {
    return <div className="h-screen bg-slate-50">{renderPage()}</div>;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        currentPage={currentPage} 
        onPageChange={setCurrentPage} 
        onCreateClick={() => setIsCreateModalOpen(true)}
        onLogout={handleLogout}
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {!isLabelingMode && <Header currentPage={currentPage} />}
        
        <div className={`flex-1 overflow-y-auto no-scrollbar ${isLabelingMode ? 'bg-slate-100' : ''}`}>
          {renderPage()}
        </div>
      </main>

      {isCreateModalOpen && (
        <CreateBatchModal 
          onClose={() => setIsCreateModalOpen(false)} 
          onStart={(id) => {
            setIsCreateModalOpen(false);
            navigateToBatchDetail(id);
          }}
        />
      )}
    </div>
  );
};

export default App;
