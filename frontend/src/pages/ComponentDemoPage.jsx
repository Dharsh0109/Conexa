import { useState } from 'react'
import {
  LayoutDashboard, Users, Briefcase, BookOpen,
  MessageSquare, Bell, Settings, Plus, Trash2,
  CheckCircle2, AlertTriangle, Info, XCircle,
} from 'lucide-react'

import DashboardSidebar      from '../components/dashboard/DashboardSidebar.jsx'
import DashboardNavbar       from '../components/dashboard/DashboardNavbar.jsx'
import Breadcrumbs           from '../components/dashboard/Breadcrumbs.jsx'
import PageHeader            from '../components/dashboard/PageHeader.jsx'
import StatCard              from '../components/dashboard/StatCard.jsx'
import DataTable             from '../components/dashboard/DataTable.jsx'
import SearchInput           from '../components/dashboard/SearchInput.jsx'
import FilterDropdown        from '../components/dashboard/FilterDropdown.jsx'
import StatusBadge           from '../components/dashboard/StatusBadge.jsx'
import ProfileCard           from '../components/dashboard/ProfileCard.jsx'
import Modal                 from '../components/dashboard/Modal.jsx'
import ConfirmationDialog    from '../components/dashboard/ConfirmationDialog.jsx'
import Tabs                  from '../components/dashboard/Tabs.jsx'
import Pagination            from '../components/dashboard/Pagination.jsx'
import FormInput             from '../components/dashboard/FormInput.jsx'
import FormSelect            from '../components/dashboard/FormSelect.jsx'
import FormTextarea          from '../components/dashboard/FormTextarea.jsx'
import FileUploadPreview     from '../components/dashboard/FileUploadPreview.jsx'
import EmptyState            from '../components/dashboard/EmptyState.jsx'
import LoadingState          from '../components/dashboard/LoadingState.jsx'
import { ToastContainer, useToast } from '../components/dashboard/ToastNotification.jsx'

// ── Mock data ────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: 'Dashboard',  icon: LayoutDashboard, to: '/dashboard' },
  { label: 'Experts',    icon: Users,            to: '/experts' },
  { label: 'Projects',   icon: Briefcase,        to: '/projects' },
  { label: 'Workshops',  icon: BookOpen,         to: '/workshops' },
  { label: 'Messages',   icon: MessageSquare,    to: '/messages' },
]

const BOTTOM_ITEMS = [
  { label: 'Notifications', icon: Bell,     to: '/notifications' },
  { label: 'Settings',      icon: Settings, to: '/settings' },
]

const TABLE_COLS = [
  { key: 'name',   label: 'Name',   sortable: true },
  { key: 'domain', label: 'Domain', sortable: true },
  { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v} /> },
  { key: 'rating', label: 'Rating', sortable: true },
  { key: 'joined', label: 'Joined', sortable: true },
]

const TABLE_ROWS = [
  { id: 1, name: 'Dr. Priya Sharma',  domain: 'Machine Learning',  status: 'active',   rating: '4.9', joined: '2024-01-12' },
  { id: 2, name: 'Rohan Mehta',       domain: 'Cloud Architecture', status: 'verified', rating: '4.8', joined: '2024-02-05' },
  { id: 3, name: 'Kavitha Rajan',     domain: 'DevOps',             status: 'pending',  rating: '4.7', joined: '2024-03-18' },
  { id: 4, name: 'Arjun Nair',        domain: 'Cybersecurity',      status: 'inactive', rating: '4.5', joined: '2024-04-02' },
  { id: 5, name: 'Sneha Iyer',        domain: 'Full-Stack Dev',     status: 'active',   rating: '4.9', joined: '2024-04-20' },
  { id: 6, name: 'Vikram Bose',       domain: 'Data Engineering',   status: 'draft',    rating: '4.3', joined: '2024-05-01' },
]

const PROFILES = [
  { name: 'Dr. Priya Sharma',  role: 'ML Engineer',        org: 'Ex-Google',       location: 'Bangalore', rating: 4.9, status: 'active',   initials: 'PS', avatarColor: 'bg-sage-500' },
  { name: 'Rohan Mehta',       role: 'Cloud Architect',    org: 'Ex-Amazon',       location: 'Mumbai',    rating: 4.8, status: 'verified', initials: 'RM', avatarColor: 'bg-terracotta-400' },
  { name: 'Kavitha Rajan',     role: 'DevOps Architect',   org: 'Independent',     location: 'Chennai',   rating: 4.7, status: 'pending',  initials: 'KR', avatarColor: 'bg-moss-600' },
]

const TABS = [
  { value: 'all',      label: 'All',      count: 6 },
  { value: 'active',   label: 'Active',   count: 2 },
  { value: 'pending',  label: 'Pending',  count: 1 },
  { value: 'verified', label: 'Verified', count: 1 },
]

const FILTER_OPTIONS = [
  { value: '',          label: 'All Domains' },
  { value: 'ml',        label: 'Machine Learning' },
  { value: 'cloud',     label: 'Cloud' },
  { value: 'devops',    label: 'DevOps' },
  { value: 'fullstack', label: 'Full-Stack' },
]

// ── Section wrapper ──────────────────────────────────────────
function Section({ title, children }) {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-widest text-moss-300 border-b border-sand-200 pb-2">
        {title}
      </h3>
      {children}
    </div>
  )
}

// ── Demo page ────────────────────────────────────────────────
export default function ComponentDemoPage() {
  const [search, setSearch]         = useState('')
  const [filter, setFilter]         = useState('')
  const [tab, setTab]               = useState('all')
  const [page, setPage]             = useState(1)
  const [modalOpen, setModalOpen]   = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmLoading, setConfirmLoading] = useState(false)
  const { toasts, add: addToast, dismiss } = useToast()

  const handleConfirm = () => {
    setConfirmLoading(true)
    setTimeout(() => {
      setConfirmLoading(false)
      setConfirmOpen(false)
      addToast({ type: 'success', title: 'Deleted', message: 'The record was removed successfully.' })
    }, 1200)
  }

  const filteredRows = TABLE_ROWS.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
                        r.domain.toLowerCase().includes(search.toLowerCase())
    const matchTab    = tab === 'all' || r.status === tab
    return matchSearch && matchTab
  })

  const PER_PAGE = 4
  const totalPages = Math.ceil(filteredRows.length / PER_PAGE)
  const pageRows   = filteredRows.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <div className="flex h-screen overflow-hidden bg-cream-100">
      {/* Sidebar */}
      <DashboardSidebar navItems={NAV_ITEMS} bottomItems={BOTTOM_ITEMS} />

      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Navbar */}
        <DashboardNavbar title="Component Library" />

        <main className="flex-1 overflow-y-auto p-6 space-y-10">

          {/* ── Page Header + Breadcrumbs ── */}
          <Section title="PageHeader · Breadcrumbs">
            <PageHeader
              title="Component Demo"
              description="A showcase of all reusable dashboard UI components."
              breadcrumbs={[{ label: 'Library', to: '/demo' }, { label: 'Overview' }]}
              actions={
                <button onClick={() => setModalOpen(true)} className="btn-primary">
                  <Plus size={14} /> Open Modal
                </button>
              }
            />
          </Section>

          {/* ── Stat Cards ── */}
          <Section title="StatCard">
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard label="Active Projects"   value="12"   delta="+3 this month"   trend="up"   icon={Briefcase}  iconColor="text-sage-500" />
              <StatCard label="Connected Experts" value="48"   delta="+8 this month"   trend="up"   icon={Users}      iconColor="text-moss-500" />
              <StatCard label="Workshops"         value="6"    delta="2 upcoming"      trend="flat" icon={BookOpen}   iconColor="text-terracotta-400" />
              <StatCard label="Engagements"       value="94"   delta="-2% vs last mo"  trend="down" icon={LayoutDashboard} iconColor="text-sage-500" />
            </div>
          </Section>

          {/* ── Tabs + Search + Filter + Table + Pagination ── */}
          <Section title="Tabs · SearchInput · FilterDropdown · DataTable · Pagination">
            <div className="card p-5 space-y-4">
              <Tabs tabs={TABS} active={tab} onChange={(v) => { setTab(v); setPage(1) }} />
              <div className="flex flex-wrap gap-3">
                <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1) }} className="flex-1 min-w-48" />
                <FilterDropdown label="All Domains" options={FILTER_OPTIONS} value={filter} onChange={setFilter} />
              </div>
              <DataTable columns={TABLE_COLS} rows={pageRows} />
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </Section>

          {/* ── Status Badges ── */}
          <Section title="StatusBadge">
            <div className="flex flex-wrap gap-3">
              {['active', 'inactive', 'pending', 'verified', 'rejected', 'draft'].map(s => (
                <StatusBadge key={s} status={s} />
              ))}
            </div>
          </Section>

          {/* ── Profile Cards ── */}
          <Section title="ProfileCard">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PROFILES.map(p => (
                <ProfileCard
                  key={p.name}
                  {...p}
                  onView={() => addToast({ type: 'info', title: 'Profile', message: `Viewing ${p.name}` })}
                />
              ))}
            </div>
          </Section>

          {/* ── Modal + Confirmation ── */}
          <Section title="Modal · ConfirmationDialog">
            <div className="flex flex-wrap gap-3">
              <button onClick={() => setModalOpen(true)} className="btn-primary">
                <Plus size={14} /> Open Modal
              </button>
              <button onClick={() => setConfirmOpen(true)} className="btn-outline text-terracotta-500 border-terracotta-300 hover:bg-terracotta-50">
                <Trash2 size={14} /> Delete (Confirm)
              </button>
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Edit Expert Profile" size="md">
              <div className="space-y-4">
                <FormInput label="Full Name" placeholder="Dr. Priya Sharma" required />
                <FormSelect
                  label="Domain"
                  required
                  placeholder="Select domain"
                  options={[
                    { value: 'ml',    label: 'Machine Learning' },
                    { value: 'cloud', label: 'Cloud Architecture' },
                    { value: 'devops',label: 'DevOps' },
                  ]}
                />
                <FormTextarea label="Bio" placeholder="Tell us about yourself…" rows={3} />
                <FileUploadPreview label="Upload CV" accept=".pdf,.doc,.docx" />
                <div className="flex justify-end gap-2 pt-2">
                  <button onClick={() => setModalOpen(false)} className="btn-outline">Cancel</button>
                  <button
                    onClick={() => {
                      setModalOpen(false)
                      addToast({ type: 'success', title: 'Saved', message: 'Profile updated successfully.' })
                    }}
                    className="btn-primary"
                  >
                    Save changes
                  </button>
                </div>
              </div>
            </Modal>

            <ConfirmationDialog
              open={confirmOpen}
              onClose={() => setConfirmOpen(false)}
              onConfirm={handleConfirm}
              title="Delete Expert?"
              description="This will permanently remove Dr. Priya Sharma from the platform. This action cannot be undone."
              confirmLabel="Yes, delete"
              danger
              loading={confirmLoading}
            />
          </Section>

          {/* ── Form Components ── */}
          <Section title="FormInput · FormSelect · FormTextarea · FileUploadPreview">
            <div className="card p-6 grid sm:grid-cols-2 gap-5">
              <FormInput
                label="Email address"
                type="email"
                placeholder="you@example.com"
                hint="We'll never share your email."
                required
              />
              <FormInput
                label="With error"
                placeholder="Enter value"
                error="This field is required."
              />
              <FormSelect
                label="Engagement type"
                placeholder="Select one"
                options={[
                  { value: 'project',  label: 'Project Mentoring' },
                  { value: 'workshop', label: 'Workshop' },
                  { value: 'lecture',  label: 'Guest Lecture' },
                ]}
                hint="Choose the type of engagement."
              />
              <FormSelect
                label="With error"
                placeholder="Select one"
                options={[{ value: 'a', label: 'Option A' }]}
                error="Please select an option."
              />
              <div className="sm:col-span-2">
                <FormTextarea
                  label="Project description"
                  placeholder="Describe the project scope and goals…"
                  hint="Minimum 100 characters recommended."
                  rows={3}
                />
              </div>
              <div className="sm:col-span-2">
                <FileUploadPreview label="Attachments" accept="image/*,.pdf" multiple />
              </div>
            </div>
          </Section>

          {/* ── Empty + Loading ── */}
          <Section title="EmptyState · LoadingState">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="card">
                <EmptyState
                  title="No experts found"
                  description="Try adjusting your search or filters to find what you're looking for."
                  action={<button className="btn-primary text-xs"><Plus size={13} /> Add Expert</button>}
                />
              </div>
              <div className="card">
                <LoadingState message="Fetching experts…" />
              </div>
            </div>
          </Section>

          {/* ── Toast Notifications ── */}
          <Section title="ToastNotification">
            <div className="flex flex-wrap gap-3">
              {[
                { type: 'success', icon: CheckCircle2, label: 'Success toast' },
                { type: 'error',   icon: XCircle,      label: 'Error toast' },
                { type: 'warning', icon: AlertTriangle, label: 'Warning toast' },
                { type: 'info',    icon: Info,          label: 'Info toast' },
              ].map(({ type, icon: Icon, label }) => (
                <button
                  key={type}
                  onClick={() => addToast({ type, title: label, message: `This is a ${type} notification example.` })}
                  className="btn-outline flex items-center gap-2 text-sm"
                >
                  <Icon size={14} /> {label}
                </button>
              ))}
            </div>
          </Section>

        </main>
      </div>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  )
}
