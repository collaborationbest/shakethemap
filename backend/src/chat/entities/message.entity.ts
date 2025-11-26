// entities/message.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { User } from "../../users/entities/user.entity";
import { Conversation } from "./conversation.entity";

export enum MessageType {
  TEXT = "text",
  FILE = "file",
  SYSTEM = "system",
}

@Entity("messages")
export class Message {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(
    () => Conversation,
    (conversation) => conversation.messages,
    {
      onDelete: "CASCADE",
      nullable: false,
    },
  )
  @Index()
  conversation: Conversation;

  @ManyToOne(
    () => User,
    (user) => user.messages,
    {
      eager: true,
      onDelete: "CASCADE",
      nullable: false,
    },
  )
  sender: User;

  @Column("text")
  content: string;

  @ManyToMany(
    () => User,
    (user) => user.readMessages,
  )
  @JoinTable({
    name: "message_read_by",
    joinColumn: { name: "messageId", referencedColumnName: "id" },
    inverseJoinColumn: { name: "userId", referencedColumnName: "id" },
  })
  readBy: User[];

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: "enum", enum: MessageType, default: MessageType.TEXT })
  type: MessageType;

  @UpdateDateColumn()
  updatedAt: Date;
}
