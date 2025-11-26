// entities/conversation.entity.ts

import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from "typeorm";
import { Candidate } from "../../candidates/candidate.entity";
import { Offer } from "../../offers/offer.entity";
import { ConversationStatus } from "./conversation-status.enum";
import { Message } from "./message.entity";

@Entity("conversations")
// Empêche les duplicatas entre le même candidat/offre
@Unique(["candidate", "offer"])
export class Conversation {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Candidate, { eager: true })
  @JoinColumn({ name: "candidateId" })
  candidate: Candidate;

  @ManyToOne(() => Offer, { eager: true })
  @JoinColumn({ name: "offerId" })
  offer: Offer;

  @Column({
    type: "enum",
    enum: ConversationStatus,
    default: ConversationStatus.WAITING_FOR_PRO_APPROVAL,
  })
  status: ConversationStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(
    () => Message,
    (message) => message.conversation,
  )
  messages: Message[];
}
