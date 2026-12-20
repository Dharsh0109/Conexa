import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function AuthProvider({ children }) {
  const [user,  setUser]  = useState(() => load('conexa_user', null))
  const [token, setToken] = useState(() => localStorage.getItem('conexa_token'))

  // Shared registry of expert profiles saved by experts — visible to institutions
  const [expertRegistry, setExpertRegistry] = useState(() => load('conexa_expert_registry', []))

  const login = (userData, jwt) => {
    setUser(userData)
    setToken(jwt)
    localStorage.setItem('conexa_user',  JSON.stringify(userData))
    localStorage.setItem('conexa_token', jwt)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('conexa_user')
    localStorage.removeItem('conexa_token')
  }

  // Called by ExpertProfile when the expert clicks "Save Changes"
  const saveExpertProfile = (profileData) => {
    const entry = {
      // Stable ID keyed to the user's email so re-saves update the same record
      id:                 user?.email ?? Date.now().toString(),
      name:               profileData.name               || user?.name  || 'Unknown',
      email:              profileData.email              || user?.email || '',
      headline:           profileData.headline           || 'Technical Expert',
      location:           profileData.location           || 'India',
      summary:            profileData.summary            || '',
      phone:              profileData.phone              || '',
      website:            profileData.website            || '',
      linkedin:           profileData.linkedin           || '',
      skills:             profileData.skills             || [],
      domain:             profileData.domain             || 'General',
      experience:         profileData.experience         || 0,
      availability:       profileData.availability       || 'available',
      verificationStatus: 'pending',
      rating:             0,
      certifications:     profileData.certifications     || [],
      engagementTypes:    profileData.engagementTypes    || [],
      education:          profileData.education          || [],
      workExperience:     profileData.workExperience     || [],
      githubUrl:          profileData.githubUrl          || '#',
      linkedinUrl:        profileData.linkedin           || '#',
      hourlyRate:         profileData.hourlyRate         || 'Negotiable',
      totalEngagements:   0,
      bio:                profileData.summary            || '',
      currentRole:        profileData.headline           || '',
      // Avatar: first two initials
      avatar: (profileData.name || user?.name || 'EX')
        .split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
      avatarColor: 'bg-sage-500',
      saved: false,
      isRegistered: true,   // flag to distinguish from mock data
    }

    setExpertRegistry(prev => {
      const updated = prev.some(e => e.id === entry.id)
        ? prev.map(e => e.id === entry.id ? entry : e)
        : [...prev, entry]
      localStorage.setItem('conexa_expert_registry', JSON.stringify(updated))
      return updated
    })
  }

  return (
    <AuthContext.Provider value={{
      user, token, login, logout, isAuthenticated: !!token,
      expertRegistry, saveExpertProfile,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
