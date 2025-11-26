// src/profiles/employee-profile.entity.ts

import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../users/entities/user.entity";

export const protectedRecruiterFields = ["user"] as const;
export type ProtectedRecruiterFields = (typeof protectedRecruiterFields)[number];

@Entity()
export class Recruiter {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  //--------------------------------
  // INFORMATIONS DE L'ENTREPRISE
  //--------------------------------

  @Column({ type: "varchar", nullable: true })
  companyName?: string;

  @OneToOne(
    () => User,
    (user) => user.candidate,
    { onDelete: "CASCADE" },
  )
  @JoinColumn({ name: "userId" })
  user: User;
}
