import type { MigrationInterface, QueryRunner } from "typeorm";

export class Init1761606967921 implements MigrationInterface {
  name = "Init1761606967921";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`address\` (\`id\` varchar(36) NOT NULL, \`lat\` decimal(10,7) NULL, \`long\` decimal(10,7) NULL, \`postcode\` varchar(255) NULL, \`country\` varchar(255) NULL, \`city\` varchar(255) NULL, \`line1\` varchar(255) NULL, \`line2\` varchar(255) NULL, \`street_number\` varchar(255) NULL, \`placeId\` varchar(255) NULL, \`formattedAddress\` varchar(255) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`alerts\` (\`id\` int NOT NULL AUTO_INCREMENT, \`distance\` int NULL, \`notifyByEmail\` tinyint NOT NULL DEFAULT 1, \`notifyBySms\` tinyint NOT NULL DEFAULT 0, \`notifyByWhatsapp\` tinyint NOT NULL DEFAULT 0, \`jobTitles\` json NULL, \`searchAddress\` varchar(500) NULL, \`candidateId\` varchar(36) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`candidate\` (\`id\` varchar(36) NOT NULL, \`phone\` varchar(255) NULL, \`birthDate\` date NULL, \`yearsOfExperience\` int NULL, \`diploma\` varchar(255) NULL, \`skills\` text NULL, \`cvUrl\` varchar(255) NULL, \`background\` text NULL, \`motivations\` text NULL, \`strengths\` text NULL, \`expectations\` text NULL, \`firstName\` varchar(255) NULL, \`lastName\` varchar(255) NULL, \`picture\` varchar(255) NULL, \`publicDescription\` text NULL, \`sectors\` json NULL, \`distanceKm\` int NULL, \`notificationTypes\` json NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`userId\` varchar(36) NULL, \`addressId\` varchar(36) NULL, UNIQUE INDEX \`REL_3930aa71e0fa24f09201811b1b\` (\`userId\`), UNIQUE INDEX \`REL_3bfaf1e659c0c5048df8a24007\` (\`addressId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`conversations\` (\`id\` varchar(36) NOT NULL, \`status\` enum ('waitingForProApproval', 'open', 'closedByPro', 'closedByEmployee') NOT NULL DEFAULT 'waitingForProApproval', \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`candidateId\` varchar(36) NULL, \`offerId\` varchar(36) NULL, UNIQUE INDEX \`IDX_f5edc0f531cccb859acd3bd40c\` (\`candidateId\`, \`offerId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`messages\` (\`id\` varchar(36) NOT NULL, \`content\` text NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`type\` enum ('text', 'file', 'system') NOT NULL DEFAULT 'text', \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`conversationId\` varchar(36) NOT NULL, \`senderId\` varchar(36) NOT NULL, INDEX \`IDX_e5663ce0c730b2de83445e2fd1\` (\`conversationId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`user\` (\`id\` varchar(36) NOT NULL, \`email\` varchar(255) NOT NULL, \`emailVerified\` tinyint NOT NULL DEFAULT 0, \`password\` varchar(255) NULL, \`resetToken\` varchar(255) NULL, \`resetTokenExpiry\` datetime NULL, \`role\` enum ('employee', 'pro', 'admin') NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_e12875dfb3b1d92d7d7c5377e2\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`recruiter\` (\`id\` varchar(36) NOT NULL, \`companyName\` varchar(255) NULL, \`userId\` varchar(36) NULL, UNIQUE INDEX \`REL_a6593fa02ecf157f2161490527\` (\`userId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`offer\` (\`id\` varchar(36) NOT NULL, \`companyName\` text NOT NULL, \`companyRegistrationNumber\` text NULL, \`companyWebsite\` text NULL, \`companyLogo\` text NULL, \`contactRecruiterTitle\` text NOT NULL, \`recruiterFirstName\` text NOT NULL, \`recruiterLastName\` text NOT NULL, \`recruiterPhone\` text NOT NULL, \`title\` varchar(255) NOT NULL, \`description\` text NOT NULL, \`numberOfPositions\` int NOT NULL DEFAULT '1', \`sectors\` text NULL, \`experienceRequired\` varchar(255) NOT NULL, \`missionStartType\` varchar(255) NOT NULL, \`missionStartDate\` date NULL, \`contractType\` varchar(255) NOT NULL, \`parentalLeaveReplacement\` tinyint NOT NULL DEFAULT 0, \`workTimeType\` varchar(255) NOT NULL, \`hoursPerWeek\` int NULL, \`remarks\` text NULL, \`qualifications\` text NULL, \`certifications\` text NULL, \`training\` text NULL, \`licenses\` text NULL, \`vehicleRequired\` tinyint NOT NULL DEFAULT 0, \`luxembourgishLevel\` varchar(255) NOT NULL, \`germanLevel\` varchar(255) NOT NULL, \`frenchLevel\` varchar(255) NOT NULL, \`englishLevel\` varchar(255) NOT NULL, \`otherLanguages\` text NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`companyAddressId\` varchar(36) NULL, \`workLocationId\` varchar(36) NULL, \`recruiterId\` varchar(36) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`waiting_list\` (\`id\` varchar(36) NOT NULL, \`email\` varchar(255) NOT NULL, \`role\` enum ('employee', 'pro', 'admin') NOT NULL, \`source\` varchar(255) NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_53bda3ebb24394c461b023684a\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`applications\` (\`id\` varchar(36) NOT NULL, \`status\` enum ('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending', \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`candidateId\` varchar(36) NOT NULL, \`offerId\` varchar(36) NOT NULL, UNIQUE INDEX \`IDX_d6163882f66f45419a1d6a1383\` (\`candidateId\`, \`offerId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`email_change_requests\` (\`id\` varchar(36) NOT NULL, \`userId\` varchar(255) NOT NULL, \`newEmail\` varchar(255) NOT NULL, \`tokenHash\` varchar(255) NOT NULL, \`expiresAt\` datetime NOT NULL, \`usedAt\` datetime NULL, \`status\` enum ('pending', 'used', 'canceled', 'expired') NOT NULL DEFAULT 'pending', \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`requestedIp\` varchar(255) NULL, \`userAgent\` varchar(255) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`notifications\` (\`id\` varchar(36) NOT NULL, \`title\` varchar(255) NOT NULL, \`text\` text NOT NULL, \`type\` enum ('EMAIL', 'WHATSAPP', 'WEBHOOK') NOT NULL, \`link\` varchar(255) NULL, \`read\` tinyint NOT NULL DEFAULT 0, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`userId\` varchar(36) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`message_read_by\` (\`messageId\` varchar(36) NOT NULL, \`userId\` varchar(36) NOT NULL, INDEX \`IDX_2095e9594291cad46d36251769\` (\`messageId\`), INDEX \`IDX_862f742679eaeaddeb7c8001c8\` (\`userId\`), PRIMARY KEY (\`messageId\`, \`userId\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`alerts\` ADD CONSTRAINT \`FK_5c1ed49ecfb4b39dbd3052a709c\` FOREIGN KEY (\`candidateId\`) REFERENCES \`candidate\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`candidate\` ADD CONSTRAINT \`FK_3930aa71e0fa24f09201811b1bb\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`candidate\` ADD CONSTRAINT \`FK_3bfaf1e659c0c5048df8a24007c\` FOREIGN KEY (\`addressId\`) REFERENCES \`address\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`conversations\` ADD CONSTRAINT \`FK_43f7c430922508580245eb324af\` FOREIGN KEY (\`candidateId\`) REFERENCES \`candidate\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`conversations\` ADD CONSTRAINT \`FK_366340970d40f32f437d73723bf\` FOREIGN KEY (\`offerId\`) REFERENCES \`offer\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`messages\` ADD CONSTRAINT \`FK_e5663ce0c730b2de83445e2fd19\` FOREIGN KEY (\`conversationId\`) REFERENCES \`conversations\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`messages\` ADD CONSTRAINT \`FK_2db9cf2b3ca111742793f6c37ce\` FOREIGN KEY (\`senderId\`) REFERENCES \`user\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`recruiter\` ADD CONSTRAINT \`FK_a6593fa02ecf157f21614905275\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`offer\` ADD CONSTRAINT \`FK_8d8f53bdfa4a9f5b8bbb6736c5e\` FOREIGN KEY (\`companyAddressId\`) REFERENCES \`address\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`offer\` ADD CONSTRAINT \`FK_544f78796b998ecf57700020063\` FOREIGN KEY (\`workLocationId\`) REFERENCES \`address\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`offer\` ADD CONSTRAINT \`FK_af702922d7b53e04a4ec24d5c37\` FOREIGN KEY (\`recruiterId\`) REFERENCES \`recruiter\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`applications\` ADD CONSTRAINT \`FK_a34254e3f2b3d20f07f8dbd6322\` FOREIGN KEY (\`candidateId\`) REFERENCES \`candidate\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`applications\` ADD CONSTRAINT \`FK_b4631cd4237281c84e84762688c\` FOREIGN KEY (\`offerId\`) REFERENCES \`offer\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`email_change_requests\` ADD CONSTRAINT \`FK_e800aef9e4acf92283f401add9a\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`notifications\` ADD CONSTRAINT \`FK_692a909ee0fa9383e7859f9b406\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`message_read_by\` ADD CONSTRAINT \`FK_2095e9594291cad46d362517694\` FOREIGN KEY (\`messageId\`) REFERENCES \`messages\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`,
    );
    await queryRunner.query(
      `ALTER TABLE \`message_read_by\` ADD CONSTRAINT \`FK_862f742679eaeaddeb7c8001c89\` FOREIGN KEY (\`userId\`) REFERENCES \`user\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`message_read_by\` DROP FOREIGN KEY \`FK_862f742679eaeaddeb7c8001c89\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`message_read_by\` DROP FOREIGN KEY \`FK_2095e9594291cad46d362517694\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`notifications\` DROP FOREIGN KEY \`FK_692a909ee0fa9383e7859f9b406\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`email_change_requests\` DROP FOREIGN KEY \`FK_e800aef9e4acf92283f401add9a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`applications\` DROP FOREIGN KEY \`FK_b4631cd4237281c84e84762688c\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`applications\` DROP FOREIGN KEY \`FK_a34254e3f2b3d20f07f8dbd6322\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`offer\` DROP FOREIGN KEY \`FK_af702922d7b53e04a4ec24d5c37\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`offer\` DROP FOREIGN KEY \`FK_544f78796b998ecf57700020063\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`offer\` DROP FOREIGN KEY \`FK_8d8f53bdfa4a9f5b8bbb6736c5e\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`recruiter\` DROP FOREIGN KEY \`FK_a6593fa02ecf157f21614905275\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`messages\` DROP FOREIGN KEY \`FK_2db9cf2b3ca111742793f6c37ce\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`messages\` DROP FOREIGN KEY \`FK_e5663ce0c730b2de83445e2fd19\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`conversations\` DROP FOREIGN KEY \`FK_366340970d40f32f437d73723bf\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`conversations\` DROP FOREIGN KEY \`FK_43f7c430922508580245eb324af\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`candidate\` DROP FOREIGN KEY \`FK_3bfaf1e659c0c5048df8a24007c\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`candidate\` DROP FOREIGN KEY \`FK_3930aa71e0fa24f09201811b1bb\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`alerts\` DROP FOREIGN KEY \`FK_5c1ed49ecfb4b39dbd3052a709c\``,
    );
    await queryRunner.query(`DROP INDEX \`IDX_862f742679eaeaddeb7c8001c8\` ON \`message_read_by\``);
    await queryRunner.query(`DROP INDEX \`IDX_2095e9594291cad46d36251769\` ON \`message_read_by\``);
    await queryRunner.query(`DROP TABLE \`message_read_by\``);
    await queryRunner.query(`DROP TABLE \`notifications\``);
    await queryRunner.query(`DROP TABLE \`email_change_requests\``);
    await queryRunner.query(`DROP INDEX \`IDX_d6163882f66f45419a1d6a1383\` ON \`applications\``);
    await queryRunner.query(`DROP TABLE \`applications\``);
    await queryRunner.query(`DROP INDEX \`IDX_53bda3ebb24394c461b023684a\` ON \`waiting_list\``);
    await queryRunner.query(`DROP TABLE \`waiting_list\``);
    await queryRunner.query(`DROP TABLE \`offer\``);
    await queryRunner.query(`DROP INDEX \`REL_a6593fa02ecf157f2161490527\` ON \`recruiter\``);
    await queryRunner.query(`DROP TABLE \`recruiter\``);
    await queryRunner.query(`DROP INDEX \`IDX_e12875dfb3b1d92d7d7c5377e2\` ON \`user\``);
    await queryRunner.query(`DROP TABLE \`user\``);
    await queryRunner.query(`DROP INDEX \`IDX_e5663ce0c730b2de83445e2fd1\` ON \`messages\``);
    await queryRunner.query(`DROP TABLE \`messages\``);
    await queryRunner.query(`DROP INDEX \`IDX_f5edc0f531cccb859acd3bd40c\` ON \`conversations\``);
    await queryRunner.query(`DROP TABLE \`conversations\``);
    await queryRunner.query(`DROP INDEX \`REL_3bfaf1e659c0c5048df8a24007\` ON \`candidate\``);
    await queryRunner.query(`DROP INDEX \`REL_3930aa71e0fa24f09201811b1b\` ON \`candidate\``);
    await queryRunner.query(`DROP TABLE \`candidate\``);
    await queryRunner.query(`DROP TABLE \`alerts\``);
    await queryRunner.query(`DROP TABLE \`address\``);
  }
}
