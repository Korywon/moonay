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
