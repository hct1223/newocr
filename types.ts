
export enum Page {
  Dashboard = 'dashboard',
  Batch = 'batch',
  BatchDetail = 'batch_detail',
  FileDetail = 'file_detail',
  DocCenter = 'doc_center',
  DocDetail = 'doc_detail',
  DataCenter = 'data_center',
  Dataset = 'dataset',
  DatasetDetail = 'dataset_detail',
  Training = 'training',
  TrainingDetail = 'training_detail',
  Integration = 'integration',
  Settings = 'settings',
  Labeling = 'labeling',
  KnowledgeGraph = 'knowledge_graph',
  KnowledgeGraphDetail = 'knowledge_graph_detail',
  // Auth Pages
  Login = 'login',
  Register = 'register',
  ForgotPassword = 'forgot_password',
  LogoutSuccess = 'logout_success'
}

export interface SummaryCard {
  label: string;
  value: string;
  trend?: string;
  status?: string;
  icon: string;
  color: string;
}

export interface BatchItem {
  id: string;
  type: string;
  count: number;
  status: 'completed' | 'processing' | 'pending';
  accuracy: number;
  time: string;
}
