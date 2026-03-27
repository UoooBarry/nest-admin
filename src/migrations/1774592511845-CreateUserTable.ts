import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUserTable1774592511845 implements MigrationInterface {
    name = 'CreateUserTable1774592511845'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."users_status_enum" AS ENUM('0', '1', '2')`);
        await queryRunner.query(`CREATE TABLE "users" ("id" SERIAL NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, "username" character varying NOT NULL, "passwordHash" character varying(255) NOT NULL, "nickname" character varying, "status" "public"."users_status_enum" NOT NULL DEFAULT '1', "remark" character varying, CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id")); COMMENT ON COLUMN "users"."id" IS 'Primary Key'; COMMENT ON COLUMN "users"."createdAt" IS 'Created time'; COMMENT ON COLUMN "users"."updatedAt" IS 'Updated time'; COMMENT ON COLUMN "users"."deletedAt" IS 'soft delete time'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "public"."users_status_enum"`);
    }

}
