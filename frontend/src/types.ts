export interface MoonayProfile {
  id: string
  username: string
}

export interface MoonayTab {
  balance: number
  created_at: string
  id: string
  name: string
  ownerId: string
}

export interface MoonayTabChange {
  amount: number
  created_at: string
  id: string
  name: string
  tab_id: string
  profiles?: MoonayProfile
}

export interface MoonayTabUser {
  id: string
  tab_id: string
  user_id: string
  user_type: 'owner' | 'user'
  profiles?: MoonayProfile
}
