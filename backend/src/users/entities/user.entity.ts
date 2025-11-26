// src/users/user.entity.ts

import { UserStatus } from "@users/user-status.enum";
import type { Notification } from "notifications/interfaces/notification.interface";
import type { NotificationService } from "notifications/notifications.service";
import { Recruiter } from "recruiters/recruiter.entity";
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Candidate } from "../../candidates/candidate.entity";
import { Message } from "../../chat/entities/message.entity";
import { UserRole } from "../user-role.enum";
@Entity()
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ default: false })
  emailVerified: boolean;

  @Column({ nullable: true })
  password: string;

  @Column({ nullable: true })
  resetToken?: string;

  @Column({ nullable: true })
  resetTokenExpiry?: Date;

  @Column({
    type: "enum",
    enum: UserRole,
  })
  role: UserRole;

  @Column({
    type: "enum",
    enum: UserStatus,
    default: UserStatus.ACTIVE,
  })
  status: UserStatus;

  @OneToOne(
    () => Candidate,
    (candidate) => candidate.user,
    { nullable: true },
  )
  candidate?: Candidate;

  @OneToOne(
    () => Recruiter,
    (recruiter) => recruiter.user,
    { nullable: true },
  )
  recruiter?: Recruiter;

  get profile(): Candidate | Recruiter | undefined {
    return this.candidate ?? this.recruiter;
  }

  get name(): string {
    if (this.candidate) {
      return `${this.candidate.firstName} ${this.candidate.lastName}`;
    }
    if (this.recruiter) {
      return this.recruiter.companyName ?? "";
    }
    return "";
  }

  @OneToMany(
    () => Message,
    (message) => message.sender,
  )
  messages: Message[];

  @ManyToMany(
    () => Message,
    (message) => message.readBy,
  )
  readMessages: Message[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  notify(notificationService: NotificationService, notification: Notification) {
    return notificationService.send(this.email, notification);
  }
}
