-- AlterTable
ALTER TABLE `blueprint_images` ADD COLUMN `path` TEXT NULL,
    MODIFY `filename` TEXT NULL;
