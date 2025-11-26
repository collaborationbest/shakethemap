// src/profiles/employee-profile.entity.ts

import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Address } from "../addresses/address.entity";
import { Alert } from "../alerts/alert.entity";
import { Conversation } from "../chat/entities/conversation.entity";
import { User } from "../users/entities/user.entity";

export const protectedCandidateFields = [
  "user",
  "phone",
  "birthDate",
  "cvUrl",
  "address",
  "conversations",
  "alerts",
] as const;
export type ProtectedCandidateFields = (typeof protectedCandidateFields)[number];

@Entity()
export class Candidate {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  //--------------------------------
  // INFORMATIONS PERSONNELLES
  //--------------------------------

  @Column({ type: "varchar", nullable: true })
  phone?: string;

  @Column({ type: "date", nullable: true })
  birthDate?: Date;

  //--------------------------------
  // EXPÉRIENCE PROFESSIONNELLE
  //--------------------------------

  @Column({ type: "int", nullable: true })
  yearsOfExperience?: number;

  @Column({ type: "varchar", length: 255, nullable: true })
  diploma?: string;

  @Column({ type: "text", nullable: true })
  skills?: string;

  @Column({ type: "varchar", nullable: true })
  cvUrl?: string; // URL du CV uploadé

  //--------------------------------
  // INFORMATIONS COMPLEMENTAIRES
  //--------------------------------
  @Column({ type: "text", nullable: true })
  background?: string; // Parcours professionnel

  @Column({ type: "text", nullable: true })
  motivations?: string;

  @Column({ type: "text", nullable: true })
  strengths?: string; // Points forts

  @Column({ type: "text", nullable: true })
  expectations?: string; // Attentes du poste

  //--------------------------------
  // OTHER INFORMATION
  //--------------------------------

  @Column({ type: "varchar", nullable: true })
  firstName: string;

  @Column({ type: "varchar", nullable: true })
  lastName: string;

  @Column({ type: "varchar", nullable: true })
  picture?: string;

  @Column({ type: "text", nullable: true })
  publicDescription?: string;

  //--------------------------------
  // FILTRAGE
  //--------------------------------

  // Secteurs d'intérêt (choix multiple)
  @Column({
    type: "json",
    nullable: true,
  })
  sectors?: string[];

  // Distance de recherche en km
  @Column({ type: "int", nullable: true })
  distanceKm?: number;

  // Types de notifications préférés
  @Column({
    type: "json",
    nullable: true,
  })
  notificationTypes?: string[];

  //--------------------------------
  // RELATIONS
  //--------------------------------
  @OneToOne(
    () => User,
    (user) => user.candidate,
    { onDelete: "CASCADE" },
  )
  @JoinColumn({ name: "userId" })
  user: User;

  @OneToOne(() => Address, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn()
  address?: Address;

  @OneToMany(
    () => Conversation,
    (conv) => conv.candidate,
  )
  conversations: Conversation[];

  @OneToMany(
    () => Alert,
    (alert) => alert.candidate,
  )
  alerts: Alert;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
