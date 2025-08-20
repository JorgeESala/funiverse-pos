import Dexie from "dexie";
export interface Screen {
  id?: number; // <- auto-increment id
  number: number;
  assignedTime: number;
  notes: string;
  paid: boolean;
  start?: number;
  paused?: number;
}

export class MyDB extends Dexie {
  screens!: Dexie.Table<Screen, number>;

  constructor() {
    super("GameRentalDB");
    this.version(1).stores({
      screens: "++id,number,assignedTime,notes,paid,start,paused",
    });
  }
}

export const db = new MyDB();
