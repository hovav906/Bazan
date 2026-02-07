import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Equipment } from '../models/equipment.model';

@Component({
  selector: 'app-equipment-item',
  templateUrl: './equipment-item.component.html',
  styleUrls: ['./equipment-item.component.scss'],
  standalone: false,
})
export class EquipmentItemComponent implements OnInit {
  @Input({ required: true }) item!: Equipment;

  @Output() onDelete = new EventEmitter();
  @Output() onViewDetails = new EventEmitter();

  constructor() {}

  ngOnInit() {}

  onViewDetailsClick() {
    this.onViewDetails.emit();
  }
  onDeleteClick() {
    this.onDelete.emit();
  }
}
