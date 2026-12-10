export type Manufacturer = {
    id: number
    name: string
    country_code: string | null
  }
  
  export type Rocket = {
    id: number
    full_name: string
    description: string | null
    image_url: string | null
    manufacturer: Manufacturer | null
    launch_cost: string | null
    maiden_flight: string | null
  }
  
  export type PaginatedResponse<T> = {
    count: number
    next: string | null
    previous: string | null
    results: T[]
  }