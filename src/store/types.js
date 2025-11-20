// export type HouseType = '1BHK' | '2BHK' | '3BHK' | '4BHK' | 'Custom' | null;

// export type BoardType = 'sensor' | 'open' | 'discrete' | 'none';

// export type SwitchType = "TV" | "FAN" | "LIGHT" | string | "N/A";

// export interface Switch {
//   id: string;//before swid: string;
//   type: string;
//   features?: {
//     rocker: boolean;
//   };
//   isManual?: boolean; // optional for backward compatibility//added
//  // position?: 'A' | 'H1' | 'H2' | 'H3';
//  location?: string;
//  //position?: string;
//   position?: {
//     left: string;
//     right: 'A' | 'H1' | 'H2' | 'H3' | null;
//   };
//   sensorPosition?: {
//     left: 'O' | 'D' | null;
//     right: 'A' | 'H1' | 'H2' | 'H3' | null;
//   };
// }
// export interface SensorChoice {
//   open: string | null;
//   ah: string | null;
//   checkbox: number;
// }
// export interface SwitchInfo {
//   switch: Switch;
//   switchboardId: string;
// }

// export interface Switchboard {
//   id: string;
//   material: 'glass' | 'wood' | 'plastic';
//   boardType?: BoardType;
//   isDecorative: boolean;
//   switches: Switch[];
//   switchboardName?: string; //To allow custom switchboard names
//   // sensorPosition?: {
//   //   left: 'Open' | 'Discrete' | null;
//   //   right: 'A' | 'H1' | 'H2' | 'H3' | null;
//   // };
//    sensorPosition?: {
//     left: SensorChoice;
//     right: SensorChoice;
//   };
// }

// export interface FlatData {
//   name: string;
//   location: string;
//   type?: string;
//   switchboards: Switchboard[];
//   subLocation: {
//     location: string;
//     switchboards: Switchboard[];
//   }[];
// }

// export interface HouseState {
//   selectedType: string | null;//before selectedType: HouseType;  
//   flatData: FlatData[];
//   currentRoom: string | null;
//   userId: string | null;
//    rooms: string[];
// }
// // Option A: Named export
// export interface TempUser {
//   id: number;
//   name: string;
//   // ... other properties
// }

// // export interface Room {
// //   id: string;
// //   name: string; 
// // }
// export interface SensorData {
//   mode: 'Open' | 'Discrete' | null;
//   position: 'A' | 'H1' | 'H2' | 'H3' | null;
// }
// export interface UserProfile {
//   refId: string;   // add this
// }