export interface Equipment {
  equipmentID: number;
  equipmentName: string;
  serialNumber: string;
  categoryName: 'Computers' | 'Networking' | 'Peripherals' | 'Tools';
  categoryId: number;
  locationName: string;
  locationId: number;
  status: 'Active' | 'InActive' | 'Broken' | 'OutDated';
  purchaseDate: string;
}
