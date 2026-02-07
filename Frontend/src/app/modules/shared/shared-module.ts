import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddEquipmentComponent } from 'src/app/add-equipment/add-equipment.component';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EquipmentListComponent } from 'src/app/equipment-list/equipment-list.component';
import { EquipmentItemComponent } from 'src/app/equipment-item/equipment-item.component';
import { EquipmentDetailsComponent } from 'src/app/equipment-details/equipment-details.component';
import { EquipmentFormComponent } from 'src/app/equipment-form/equipment-form.component';
import { SearchModalComponent } from 'src/app/search-modal/search-modal.component';

@NgModule({
  declarations: [
    AddEquipmentComponent,
    EquipmentListComponent,
    EquipmentItemComponent,
    EquipmentDetailsComponent,
    EquipmentFormComponent,
    SearchModalComponent,
  ],
  imports: [CommonModule, IonicModule.forRoot(), ReactiveFormsModule, FormsModule],
  exports: [
    AddEquipmentComponent,
    EquipmentListComponent,
    EquipmentItemComponent,
    EquipmentDetailsComponent,
    EquipmentFormComponent,
    SearchModalComponent,
  ],
})
export class SharedModule {}
