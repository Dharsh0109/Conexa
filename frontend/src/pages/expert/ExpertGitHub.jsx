import { Github, Star, GitFork, Users, BookOpen, Code2, AlertCircle } from 'lucide-react'
import { githubData } from '../../data/expertMockData.js'

const langDotColor = {
  Python:           'bg-sage-500',
  Go:               'bg-moss-500',
  JavaScript:       'bg-terracotta-400',
  'C++':            'bg-sand-400',
  'Jupyter Notebook': 'bg-terracotta-300',
}

export default function ExpertGitHub() {
  const g = githubData

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-moss-700">GitHub Profile</h2>
        <p className="text-sm text-moss-400 mt-0.5">Sample GitHub data — not a live integration.</p>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-terracotta-50 border border-terracotta-200">
        <AlertCircle size={16} className="text-terracotta-500 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-terracotta-700">
          This section displays <strong>illustrative sample data</strong> for demonstration purposes.
          Live GitHub integration is not implemented in this version.
        </p>
      </div>

      {/* Profile card */}
      <div className="card p-6 flex flex-col sm:flex-row items-start gap-5">
        <div className="w-16 h-16 rounded-2xl bg-olive-700 flex items-center justify-center flex-shrink-0">
          <Github size={32} className="text-cream-100" />
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <p className="text-lg font-bold text-moss-800">@{g.username}</p>
              <p className="text-sm text-moss-500 mt-0.5">{g.bio}</p>
            </div>
            <a
              href={`https://github.com/${g.username}`}
              target="_blank"
              rel="noreferrer"
              className="btn-outline text-xs py-1.5 flex items-center gap-1.5"
            >
              <Github size={13} /> View on GitHub
            </a>
          </div>
          <div className="flex flex-wrap gap-5 mt-4 text-sm text-moss-600">
            <span className="flex items-center gap-1.5"><Users size={14} className="text-moss-400" /> <strong>{g.followers.toLocaleString()}</strong> followers</span>
            <span className="flex items-center gap-1.5"><Users size={14} className="text-moss-400" /> <strong>{g.following}</strong> following</span>
            <span className="flex items-center gap-1.5"><BookOpen size={14} className="text-moss-400" /> <strong>{g.publicRepos}</strong> repos</span>
            <span className="flex items-center gap-1.5"><Star size={14} className="text-moss-400" /> <strong>{g.stars.toLocaleString()}</strong> stars earned</span>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Contributions (2024)', value: g.contributions, icon: Code2 },
          { label: 'Public Repos',         value: g.publicRepos,   icon: BookOpen },
          { label: 'Total Stars',          value: g.stars,         icon: Star },
          { label: 'Member Since',         value: g.joinedYear,    icon: Github },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="card p-4 text-center">
            <Icon size={18} className="text-moss-400 mx-auto mb-2" />
            <p className="text-xl font-bold text-moss-700">{value}</p>
            <p className="text-xs text-moss-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Top languages */}
      <div className="card p-5">
        <p className="text-sm font-semibold text-moss-700 mb-4">Top Languages</p>
        <div className="space-y-3">
          {g.topLanguages.map(lang => (
            <div key={lang.name} className="flex items-center gap-3">
              <span className="text-xs text-moss-600 w-28 flex-shrink-0">{lang.name}</span>
              <div className="flex-1 bg-sand-100 rounded-full h-2">
                <div className={`${lang.color} h-2 rounded-full transition-all duration-700`} style={{ width: `${lang.percent}%` }} />
              </div>
              <span className="text-xs text-moss-400 w-8 text-right flex-shrink-0">{lang.percent}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pinned repos */}
      <div>
        <p className="text-sm font-semibold text-moss-700 mb-3">Featured Repositories</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {g.pinnedRepos.map(repo => (
            <div key={repo.id} className="card p-4 hover:shadow-panel transition-shadow">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen size={14} className="text-sage-500 flex-shrink-0" />
                  <p className="text-sm font-semibold text-sage-600 hover:underline cursor-pointer">{repo.name}</p>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-sand-100 text-moss-500 flex-shrink-0">Public</span>
              </div>
              <p className="text-xs text-moss-500 mt-2 leading-relaxed">{repo.description}</p>
              <div className="flex items-center gap-4 mt-3 text-xs text-moss-400">
                <span className="flex items-center gap-1">
                  <span className={`w-2.5 h-2.5 rounded-full ${langDotColor[repo.language] ?? 'bg-moss-300'}`} />
                  {repo.language}
                </span>
                <span className="flex items-center gap-1"><Star size={11} /> {repo.stars.toLocaleString()}</span>
                <span className="flex items-center gap-1"><GitFork size={11} /> {repo.forks}</span>
                <span className="ml-auto">Updated {repo.updatedAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
