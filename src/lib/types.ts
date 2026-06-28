// ===== User & Auth Types =====
export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  role: UserRole;
  department?: string;
  phone?: string;
  created_at: string;
}

export type UserRole = 
  | 'ceo' | 'coo' | 'cto' | 'product_owner' 
  | 'business_analyst' | 'project_manager' | 'developer'
  | 'qa' | 'designer' | 'researcher' | 'operations'
  | 'viewer' | 'admin';

export const ROLE_LABELS: Record<UserRole, string> = {
  ceo: 'CEO',
  coo: 'COO', 
  cto: 'CTO',
  product_owner: 'Product Owner',
  business_analyst: 'Business Analyst',
  project_manager: 'Project Manager',
  developer: 'Developer',
  qa: 'QA Engineer',
  designer: 'Designer',
  researcher: 'Researcher',
  operations: 'Operations',
  viewer: 'Viewer',
  admin: 'Admin',
};

// ===== Project Types =====
export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: Priority;
  progress: number;
  start_date: string;
  end_date: string;
  budget: number;
  spent: number;
  team: string[];
  manager: string;
  created_at: string;
}

export type ProjectStatus = 'planning' | 'in_progress' | 'review' | 'completed' | 'on_hold' | 'cancelled';
export type Priority = 'critical' | 'high' | 'medium' | 'low';
export type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'review' | 'done';

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  planning: 'Lên kế hoạch',
  in_progress: 'Đang thực hiện',
  review: 'Đang xem xét',
  completed: 'Hoàn thành',
  on_hold: 'Tạm dừng',
  cancelled: 'Đã hủy',
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  critical: 'Nghiêm trọng',
  high: 'Cao',
  medium: 'Trung bình',
  low: 'Thấp',
};

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  backlog: 'Backlog',
  todo: 'Cần làm',
  in_progress: 'Đang làm',
  review: 'Đang review',
  done: 'Hoàn thành',
};

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  project_id: string;
  assignee?: string;
  assignee_name?: string;
  assignee_avatar?: string;
  due_date?: string;
  tags: string[];
  subtasks: Subtask[];
  created_at: string;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Sprint {
  id: string;
  name: string;
  project_id: string;
  start_date: string;
  end_date: string;
  status: 'planning' | 'active' | 'completed';
  tasks: string[];
}

export interface Milestone {
  id: string;
  title: string;
  project_id: string;
  due_date: string;
  completed: boolean;
  description: string;
}

// ===== Business Types =====
export interface Opportunity {
  id: string;
  title: string;
  client: string;
  value: number;
  stage: PipelineStage;
  probability: number;
  assignee: string;
  expected_close: string;
  description: string;
  score: number;
  created_at: string;
}

export type PipelineStage = 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';

export const PIPELINE_LABELS: Record<PipelineStage, string> = {
  lead: 'Tiềm năng',
  qualified: 'Đủ điều kiện',
  proposal: 'Đề xuất',
  negotiation: 'Đàm phán',
  closed_won: 'Thành công',
  closed_lost: 'Thất bại',
};

export interface OKR {
  id: string;
  objective: string;
  quarter: string;
  progress: number;
  key_results: KeyResult[];
  owner: string;
}

export interface KeyResult {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
}

export interface Meeting {
  id: string;
  title: string;
  date: string;
  attendees: string[];
  notes: string;
  action_items: string[];
  ai_summary?: string;
}

// ===== Analytics Types =====
export interface Dataset {
  id: string;
  name: string;
  file_name: string;
  columns: DataColumn[];
  row_count: number;
  uploaded_at: string;
  uploaded_by: string;
}

export interface DataColumn {
  name: string;
  type: 'string' | 'number' | 'date' | 'boolean';
  sample_values: string[];
}

export interface KPIDefinition {
  id: string;
  name: string;
  value: number;
  previous_value: number;
  unit: string;
  icon: string;
  trend: 'up' | 'down' | 'neutral';
  color: string;
}

// ===== Document Types =====
export interface Document {
  id: string;
  name: string;
  category: DocumentCategory;
  file_url: string;
  file_type: string;
  file_size: number;
  uploaded_by: string;
  uploaded_at: string;
  tags: string[];
  description?: string;
}

export type DocumentCategory = 
  | 'business' | 'meeting' | 'contract' | 'research' 
  | 'technical' | 'prd' | 'srs' | 'architecture' | 'other';

export const DOCUMENT_CATEGORY_LABELS: Record<DocumentCategory, string> = {
  business: 'Kinh doanh',
  meeting: 'Biên bản họp',
  contract: 'Hợp đồng',
  research: 'Nghiên cứu',
  technical: 'Kỹ thuật',
  prd: 'PRD',
  srs: 'SRS',
  architecture: 'Kiến trúc',
  other: 'Khác',
};

// ===== Notification Types =====
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  link?: string;
  created_at: string;
}

// ===== AI Types =====
export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AIConversation {
  id: string;
  title: string;
  messages: AIMessage[];
  context?: string;
  created_at: string;
}

// ===== Navigation Types =====
export interface NavItem {
  title: string;
  href: string;
  icon: string;
  badge?: number;
  children?: NavItem[];
}

export interface BreadcrumbItem {
  title: string;
  href?: string;
}
