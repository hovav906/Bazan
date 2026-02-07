import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Equipment } from '../models/equipment.model';
import { EquipmentService } from '../services/EquipmentService';
import { LoadingController, ModalController } from '@ionic/angular';
import { EquipmentDetailsComponent } from '../equipment-details/equipment-details.component';

@Component({
  selector: 'app-equipment-list',
  templateUrl: './equipment-list.component.html',
  styleUrls: ['./equipment-list.component.scss'],
  standalone: false,
})
export class EquipmentListComponent {
  @Input({ required: true }) equipment!: Equipment[];

  @Output() onItemDeleted = new EventEmitter<Equipment>();
  @Output() refreshItem = new EventEmitter<Equipment>();

  constructor(
    private service: EquipmentService,
    private modalCtrl: ModalController,
    private loadingCtrl: LoadingController,
  ) {}

  async onDelete(item: Equipment) {
    const isConfirmed = await this.service.showConfirm(
      'Delete item',
      `Are you sure you want to delete '${item.equipmentName}' ?`,
    );
    if (!isConfirmed) return;
    const loader = await this.loadingCtrl.create({ message: 'deleting...' });
    loader.present();
    try {
      await this.service.deleteEquipment(item.equipmentID);
      this.service.showSuccessToast('Item deleted successfully');
      this.onItemDeleted.emit(item);
    } catch (error: any) {
      console.error(error);
      this.service.showErrorToast(error.message);
    } finally {
      loader.dismiss();
    }
  }

  async onViewDetails(item: Equipment) {
    const modal = await this.modalCtrl.create({
      component: EquipmentDetailsComponent,
      componentProps: {
        item,
      },
    });
    modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.isUpdate) {
      this.refreshItem.emit(item);
    }
  }
}
