import { Component, Input, OnInit } from '@angular/core';
import { Equipment } from '../models/equipment.model';
import { LoadingController, ModalController } from '@ionic/angular';
import { EquipmentService } from '../services/EquipmentService';

@Component({
  selector: 'app-equipment-details',
  templateUrl: './equipment-details.component.html',
  styleUrls: ['./equipment-details.component.scss'],
  standalone: false,
})
export class EquipmentDetailsComponent {
  @Input() item: Equipment | undefined;
  isEditMode = false;

  constructor(
    private modalCtrl: ModalController,
    private loadingCtrl: LoadingController,
    private service: EquipmentService,
  ) {}

  close(isUpdate: boolean) {
    this.modalCtrl.dismiss({ isUpdate });
  }

  toggleEdit() {
    this.isEditMode = !this.isEditMode;
  }

  async onUpdate(updatedData: Equipment) {
    const loader = await this.loadingCtrl.create({ message: 'Updating...' });
    loader.present();
    try {
      await this.service.updateEquipment(updatedData);
      this.service.showSuccessToast('Item updated successfully');
      this.close(true);
    } catch (error: any) {
      console.error(error);
      this.service.showErrorToast(
        `Could not update item - ${error.statusText ?? error.message}`,
      );
    } finally {
      loader.dismiss();
    }
  }
}
