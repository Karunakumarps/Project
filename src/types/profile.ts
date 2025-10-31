// export interface UserProfile {
//   //customer_id: string;
//role: "employee";
//   email:string;
//   location: string;
//   siteName:string;
//   towerName: string;
//   flatNumber: string;
//   floor: string;
//   isProfileComplete: boolean;
// }

export type UserProfile =
  | {
      role: "user";
      email: string;
      isProfileComplete: boolean;
      location: string;
      siteName: string;
      towerName: string;
      flatNumber: string;
      floor: string;
    } 
  | {
      role: "employee";
      email: string; 
      isProfileComplete: boolean;
      fullName: string;
      employeeId: string;
      department: string;
      position: string;
      phoneNumber?: string; 

    };
export interface ProfileState {
  data: UserProfile | null;
  loading: boolean;
  error: string | null;
  isProfileComplete?: boolean;//added line
  formData: {
    location: string;
    siteName: string;
    towerName: string;
    flatNumber: string;
    floor: string;
  };

}