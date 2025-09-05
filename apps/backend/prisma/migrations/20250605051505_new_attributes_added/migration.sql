-- AlterTable
ALTER TABLE `blueprint_images` ADD COLUMN `dimensions` JSON NULL;

-- AlterTable
ALTER TABLE `components` ADD COLUMN `geometricData` JSON NULL;
