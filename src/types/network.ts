export type AgencyStatus = 'operational' | 'maintenance' | 'offline';
export type ATMStatus = AgencyStatus;
export type ActiveFilter = 'all' | AgencyStatus;
export type ViewMode = 'agencies' | 'atms';
export type ServiceStatus = 'available' | 'unavailable';
export interface OpeningHours { weekdays: string; saturday: string; sunday: string }
export interface ATM { id: string; status: ATMStatus; withdrawalAvailable: boolean; depositAvailable: boolean; lastUpdated: string; maintenanceMessage?: string }
export interface Service { name: string; status: ServiceStatus; icon: string }
export interface Agency { id: string; name: string; coordinates: [number, number]; status: AgencyStatus; address: string; openingHours: OpeningHours; depositAvailable: boolean; services: Service[]; atms: ATM[] }
