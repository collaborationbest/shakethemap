import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from "typeorm";
import { Candidate } from "../candidates/candidate.entity";
import { Offer } from "../offers/offer.entity";
import { ApplicationStatus } from "./application-status.enum";

@Entity("applications")
@Unique(["candidate", "offer"]) // Un candidat ne peut avoir qu'une seule candidature par offre
export class Application {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Candidate, { nullable: false, onDelete: "CASCADE" })
  candidate: Candidate;

  @ManyToOne(() => Offer, { nullable: false, onDelete: "CASCADE" })
  offer: Offer;

  @Column({
    type: "enum",
    enum: ApplicationStatus,
    default: ApplicationStatus.PENDING,
  })
  status: ApplicationStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
