import { Component, Input, OnInit } from '@angular/core';
import { LoadingController, ModalController } from '@ionic/angular';
import { Equipment } from '../models/equipment.model';
import { EquipmentService } from '../services/EquipmentService';

@Component({
  selector: 'app-add-equipment',
  templateUrl: './add-equipment.component.html',
  styleUrls: ['./add-equipment.component.scss'],
  standalone: false,
})
export class AddEquipmentComponent implements OnInit {
  @Input() item: Equipment | undefined;
  constructor(
    private modalCtrl: ModalController,
    private loadingCtrl: LoadingController,
    private service: EquipmentService,
  ) {}

  ngOnInit() {}

  close(isUpdate: boolean, newItem?: Equipment) {
    this.modalCtrl.dismiss({ isUpdate, newItem });
  }

  async onAdd(newData: Equipment) {
    const loader = await this.loadingCtrl.create({ message: 'Creating...' });
    loader.present();
    try {
      const newItem = await this.service.addEquipment(newData);
      this.service.showSuccessToast('Item created successfully');
      this.close(true, newItem);
    } catch (error: any) {
      console.error(error);
      this.service.showErrorToast(
        `Could not create item - ${error.statusText ?? error.message}`,
      );
    } finally {
      loader.dismiss();
    }
  }
}
