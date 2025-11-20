// export type Role = 'user' | 'employee' | 'admin';

// export interface EmployeeProfile {
//   employeeId: string;
//   department: string;
//   position: string;
//   phoneNumber?: string;
// }

// export interface LoginCredentials {
//   email: string;
//   password: string;
//   role?: Role;
// }


// export interface SignupCredentials extends LoginCredentials {
//   fullName: string;
//   role?: Role; // 'user' | 'employee' | 'admin'
//   profile?: EmployeeProfile;
// }

// export interface AuthResponse {
//   user: {
//     [x: string]: string;
//     //customer_id: string;
//     email: string;
//     fullName: string;
//     token: string;
   
//   };
// }

// export interface ProfileResponse {
//   customer_id: string;
//   isProfileComplete: boolean;
//   location?: string;
//   towerName?: string;
//   flatNumber?: string;
//   floor?: string;
// }

// export interface AuthState {
//   user: AuthResponse['user'] | null;
//    role: string | null; 
//   loading: boolean;
//   error: string | null;
// }
