-- AlterTable
ALTER TABLE `blueprint_files` ADD COLUMN `totalPages` INTEGER NULL;

-- AlterTable
ALTER TABLE `takeoffs` ADD COLUMN `conversionStatus` ENUM('processing', 'completed', 'failed') NOT NULL DEFAULT 'processing';
