import Card from '../components/ui/Card.jsx'

function Placeholder({ title, description }) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-moss-700">{title}</h2>
        <p className="text-sm text-moss-400 mt-0.5">{description}</p>
      </div>
      <Card className="p-12 flex flex-col items-center justify-center text-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-sand-100 flex items-center justify-center">
          <div className="w-5 h-5 rounded bg-sage-300" />
        </div>
        <p className="text-sm font-medium text-moss-600">Coming soon</p>
        <p className="text-xs text-moss-300 max-w-xs">
          This section is under development. Check back soon.
        </p>
      </Card>
    </div>
  )
}

export function ComingSoonPage({ title, description }) {
  return <Placeholder title={title} description={description} />
}

export function ExpertsPage() {
  return <Placeholder title="Experts" description="Browse and connect with technical professionals." />
}

export function ProjectsPage() {
  return <Placeholder title="Projects" description="Manage your academic and industry projects." />
}

export function WorkshopsPage() {
  return <Placeholder title="Workshops" description="Discover and schedule technical workshops." />
}

export function MessagesPage() {
  return <Placeholder title="Messages" description="Communicate with experts and institutions." />
}

export function NotificationsPage() {
  return <Placeholder title="Notifications" description="Stay up to date with your activity." />
}

export function SettingsPage() {
  return <Placeholder title="Settings" description="Manage your account and preferences." />
}
