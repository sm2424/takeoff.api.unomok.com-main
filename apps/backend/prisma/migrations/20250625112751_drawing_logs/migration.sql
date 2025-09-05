-- CreateTable
CREATE TABLE `drawing_logs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `blueprintImageId` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `drawingId` INTEGER NULL,
    `componentId` INTEGER NULL,
    `action` ENUM('create', 'update', 'delete') NOT NULL,
    `componentName` VARCHAR(191) NULL,
    `isUsingComponent` BOOLEAN NULL DEFAULT true,
    `drawingMetadata` JSON NULL,
    `componentMetadata` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `drawing_logs` ADD CONSTRAINT `drawing_logs_blueprintImageId_fkey` FOREIGN KEY (`blueprintImageId`) REFERENCES `blueprint_images`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
