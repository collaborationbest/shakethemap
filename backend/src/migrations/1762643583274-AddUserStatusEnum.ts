import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUserStatusEnum1762643583274 implements MigrationInterface {
  name = "AddUserStatusEnum1762643583274";
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`user\` ADD \`status\` enum('active', 'pending_delete', 'deleted') NOT NULL DEFAULT 'active'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`status\``);
  }
}
