-- AlterTable
ALTER TABLE `components` ADD COLUMN `selectionType` ENUM('allPages', 'currentPage') NULL DEFAULT 'allPages';
