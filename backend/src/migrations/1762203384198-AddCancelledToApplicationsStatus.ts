import type { MigrationInterface, QueryRunner } from "typeorm";

export class AddCancelledToApplicationsStatus1762203384198 implements MigrationInterface {
  name = "AddCancelledToApplicationsStatus1762203384198";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE applications
            MODIFY COLUMN status ENUM('pending', 'approved', 'rejected', 'cancelled') NOT NULL DEFAULT 'pending';
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // mysql
    await queryRunner.query(`
            ALTER TABLE applications
            MODIFY COLUMN status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending';
        `);
  }
}
