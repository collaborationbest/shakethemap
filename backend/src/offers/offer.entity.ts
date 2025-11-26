import { Recruiter } from "recruiters/recruiter.entity";
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Address } from "../addresses/address.entity";

@Entity()
export class Offer {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  // ------------------------------------------------ //
  // ------------- Company informations ------------- //
  // ------------------------------------------------ //

  @Column({ type: "text" })
  companyName: string;

  @Column({ type: "text", nullable: true })
  companyRegistrationNumber?: string | undefined;

  @Column({ type: "text", nullable: true })
  companyWebsite?: string;

  // Relations
  @ManyToOne(() => Address, { nullable: true, onDelete: "SET NULL" })
  companyAddress: Address;

  @Column({ type: "text", nullable: true })
  companyLogo?: string;

  // ------------------------------------------------ //
  // -------------- Recruiter informations ---------- //
  // ------------------------------------------------ //

  @Column({ type: "text" })
  contactRecruiterTitle: string;

  @Column({ type: "text" })
  recruiterFirstName: string;

  @Column({ type: "text" })
  recruiterLastName: string;

  @Column({ type: "text" })
  recruiterPhone: string;

  // ------------------------------------------------ //
  // --------------- Job description ---------------- //
  // ------------------------------------------------ //

  // Job description
  @Column()
  title: string;

  @Column({ type: "text" })
  description: string;

  @Column({ type: "int", default: 1 })
  numberOfPositions: number;

  @Column({ type: "simple-array", nullable: true })
  sectors?: string[];

  // ------------------------------------------------ //
  // -------------------- Conditions ---------------- //
  // ------------------------------------------------ //

  // Conditions
  @Column()
  experienceRequired: string;

  @Column()
  missionStartType: string;

  @Column({ type: "date", nullable: true })
  missionStartDate?: string;

  @Column()
  contractType: string;

  @Column({ default: false })
  parentalLeaveReplacement: boolean;

  @ManyToOne(() => Address, { nullable: true, onDelete: "SET NULL" })
  workLocation: Address;

  @Column()
  workTimeType: string;

  @Column({ type: "int", nullable: true })
  hoursPerWeek?: number;

  @Column({ type: "text", nullable: true })
  remarks?: string;

  // ------------------------------------------------ //
  // -------------------- Skills -------------------- //
  // ------------------------------------------------ //

  @Column({ type: "text", nullable: true })
  qualifications?: string;

  @Column({ type: "text", nullable: true })
  certifications?: string;

  @Column({ type: "text", nullable: true })
  training?: string;

  @Column({ type: "simple-array", nullable: true })
  licenses?: string[];

  @Column({ default: false })
  vehicleRequired: boolean;

  // ------------------------------------------------ //
  // -------------------- Languages ----------------- //
  // ------------------------------------------------ //

  @Column()
  luxembourgishLevel: string;

  @Column()
  germanLevel: string;

  @Column()
  frenchLevel: string;

  @Column()
  englishLevel: string;

  @Column({ type: "text", nullable: true })
  otherLanguages?: string;

  // ------------------------------------------------ //
  // -------------------- Relations ----------------- //
  // ------------------------------------------------ //

  @ManyToOne(() => Recruiter, { nullable: false })
  recruiter: Recruiter;

  // ------------------------------------------------ //
  // -------------------- Metadata ------------------ //
  // ------------------------------------------------ //

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
