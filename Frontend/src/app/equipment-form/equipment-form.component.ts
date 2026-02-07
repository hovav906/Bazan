import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Equipment } from '../models/equipment.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-equipment-form',
  templateUrl: './equipment-form.component.html',
  styleUrls: ['./equipment-form.component.scss'],
  standalone: false,
})
export class EquipmentFormComponent implements OnInit {
  @Input() initialData?: Equipment;
  @Input() submitLabel: string = 'Save';
  @Output() formSubmit = new EventEmitter<Equipment>();

  equipmentForm!: FormGroup;
  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    console.log(this.initialData)
    this.equipmentForm = this.fb.group({
      equipmentName: [
        this.initialData?.equipmentName || '',
        Validators.required,
      ],
      serialNumber: [
        this.initialData?.serialNumber || '',
        [
          Validators.required,
          Validators.pattern(/^[A-Z]{2}-\d{4}$/), // SN-1234
        ],
      ],
      categoryId: [this.initialData?.categoryId || '', Validators.required],
      locationId: [this.initialData?.locationId || '', Validators.required],
      status: [this.initialData?.status || '', Validators.required],
      purchaseDate: [
        this.initialData?.purchaseDate?.split('T')[0] ||
          new Date().toISOString(),
        this.dateValidator,
      ],
    });
  }

  dateValidator(control: any) {
    const today = new Date();
    const selected = new Date(control.value);
    return selected <= today ? null : { futureDate: true };
  }

  submit() {
    if (!this.equipmentForm.valid) {
      this.equipmentForm.markAllAsTouched();
      return;
    }
    this.formSubmit.emit({
      ...this.equipmentForm.value,
      equipmentID: this.initialData?.equipmentID,
    });
  }
}
