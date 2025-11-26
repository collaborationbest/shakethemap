import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";

export enum EmailChangeStatus {
  PENDING = "pending",
  USED = "used",
  CANCELED = "canceled",
  EXPIRED = "expired",
}

@Entity("email_change_requests")
export class EmailChangeRequest {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  user: User;

  @Column()
  userId: string;

  @Column()
  newEmail: string;

  @Column()
  tokenHash: string;

  @Column()
  expiresAt: Date;

  @Column({ nullable: true })
  usedAt?: Date;

  @Column({
    type: "enum",
    enum: EmailChangeStatus,
    default: EmailChangeStatus.PENDING,
  })
  status: EmailChangeStatus;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ nullable: true })
  requestedIp?: string;

  @Column({ nullable: true })
  userAgent?: string;
}
