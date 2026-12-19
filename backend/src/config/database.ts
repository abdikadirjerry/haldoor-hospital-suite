import { MongoClient, type Collection } from "mongodb";
import {
  createSeedAppointments,
  createSeedDepartments,
  createSeedUsers,
} from "../seed/seedData.js";
import type { Appointment, Department, UserAccount } from "../types/hospital.js";

export type StorageMode = "mongodb" | "memory";

let mode: StorageMode = "memory";
let usersCol: Collection<UserAccount> | null = null;
let deptCol: Collection<Department> | null = null;
let aptCol: Collection<Appointment> | null = null;

let memUsers: UserAccount[] = createSeedUsers();
let memDepts: Department[] = createSeedDepartments();
let memApts: Appointment[] = createSeedAppointments();

export async function connectHospitalDb(): Promise<StorageMode> {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
  const dbName = process.env.MONGODB_DB || "haldoor_hospital";
  try {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 2000 });
    await client.connect();
    const db = client.db(dbName);
    usersCol = db.collection<UserAccount>("users");
    deptCol = db.collection<Department>("departments");
    aptCol = db.collection<Appointment>("appointments");

    if ((await usersCol.countDocuments()) === 0) await usersCol.insertMany(createSeedUsers());
    if ((await deptCol.countDocuments()) === 0) await deptCol.insertMany(createSeedDepartments());
    if ((await aptCol.countDocuments()) === 0) await aptCol.insertMany(createSeedAppointments());
    mode = "mongodb";
  } catch (err) {
    console.error("[Haldoor MongoDB fallback]", err);
    mode = "memory";
  }
  return mode;
}

export const getStorageMode = (): StorageMode => mode;

export async function listUsers(): Promise<UserAccount[]> {
  return mode === "mongodb" && usersCol
    ? usersCol.find({}, { projection: { _id: 0 } }).toArray()
    : [...memUsers];
}

export async function findUserByEmail(email: string): Promise<UserAccount | null> {
  const normalized = email.trim().toLowerCase();
  if (mode === "mongodb" && usersCol) {
    return usersCol.findOne({ email: normalized }, { projection: { _id: 0 } });
  }
  return memUsers.find((u) => u.email.toLowerCase() === normalized) || null;
}

export async function findUserById(userId: string): Promise<UserAccount | null> {
  if (mode === "mongodb" && usersCol) {
    return usersCol.findOne({ userId }, { projection: { _id: 0 } });
  }
  return memUsers.find((u) => u.userId === userId) || null;
}

export async function insertUser(user: UserAccount): Promise<UserAccount> {
  if (mode === "mongodb" && usersCol) {
    await usersCol.insertOne({ ...user });
  } else {
    memUsers.unshift(user);
  }
  return user;
}

export async function listDepartments(): Promise<Department[]> {
  return mode === "mongodb" && deptCol
    ? deptCol.find({}, { projection: { _id: 0 } }).toArray()
    : [...memDepts];
}

export async function listAppointments(): Promise<Appointment[]> {
  return mode === "mongodb" && aptCol
    ? aptCol.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray()
    : [...memApts];
}

export async function insertAppointment(apt: Appointment): Promise<Appointment> {
  if (mode === "mongodb" && aptCol) {
    await aptCol.insertOne({ ...apt });
  } else {
    memApts.unshift(apt);
  }
  return apt;
}

export async function saveAppointment(updated: Appointment): Promise<Appointment> {
  if (mode === "mongodb" && aptCol) {
    await aptCol.updateOne(
      { appointmentId: updated.appointmentId },
      { $set: { status: updated.status, notes: updated.notes } }
    );
  } else {
    const idx = memApts.findIndex((a) => a.appointmentId === updated.appointmentId);
    if (idx !== -1) memApts[idx] = updated;
  }
  return updated;
}
