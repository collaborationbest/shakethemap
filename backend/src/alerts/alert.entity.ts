// src/profiles/pro-profile.entity.ts (ou à déplacer dans src/alerts/alert.entity.ts si ça grossit)

import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Candidate } from "../candidates/candidate.entity";

@Entity("alerts")
export class Alert {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(
    () => Candidate,
    (candidate) => candidate.alerts,
    {
      onDelete: "CASCADE",
    },
  )
  candidate: Candidate;

  // Distance en kilomètres (ex: 25 = 25km)
  @Column({ type: "int", nullable: true })
  distance: number;

  // Notification par email
  @Column({ type: "boolean", default: true })
  notifyByEmail: boolean;

  // Notification par SMS
  @Column({ type: "boolean", default: false })
  notifyBySms: boolean;

  // Notification par WhatsApp
  @Column({ type: "boolean", default: false })
  notifyByWhatsapp: boolean;

  // Métiers recherchés (stockés comme JSON)
  @Column({ type: "json", nullable: true })
  jobTitles: string[];

  // Adresse de recherche
  @Column({ type: "varchar", length: 500, nullable: true })
  searchAddress: string;
}
