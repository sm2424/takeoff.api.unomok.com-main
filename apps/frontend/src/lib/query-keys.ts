export const queryKeys = {
  user: {
    me: 'user/me',
    list: 'user/list',
  },
  takeoff: {
    details: (takeoffId: string) => ['takeoff/details', takeoffId],
    blueprintFiles: (takeoffId: string) => [
      'takeoff/blueprint-files',
      takeoffId,
    ],
    blueprintImages: (blueprintId: string) => [
      'takeoff/blueprint-images',
      blueprintId,
    ],
    components: (
      blueprintFileId: string,
      blueprintImageId?: string,
      activeTab?: string,
      search?: string,
    ) => [
      'takeoff/components',
      blueprintFileId,
      blueprintImageId,
      activeTab,
      search,
    ],
    drawings: (imageId: string) => ['takeoff/drawings', imageId],
    drawingLogs: (blueprintFileId: string) => [
      'takeoff/drawing-logs',
      blueprintFileId,
    ],
  },
};
