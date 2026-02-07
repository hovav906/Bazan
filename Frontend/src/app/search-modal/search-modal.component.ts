import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

export interface Criteria {
  name: string;
  categoryId: string;
  purchaseDate: string;
}

@Component({
  selector: 'app-search-modal',
  templateUrl: './search-modal.component.html',
  styleUrls: ['./search-modal.component.scss'],
  standalone: false,
})
export class SearchModalComponent implements OnInit {
  criteria: Criteria = {
    name: '',
    categoryId: '',
    purchaseDate: '',
  };

  constructor(private modalCtrl: ModalController) {}

  ngOnInit() {}

  dismiss() {
    this.modalCtrl.dismiss();
  }

  applySearch() {
    const hasValues = Object.values(this.criteria).some((val) => val !== '');
    if (hasValues) {
      this.modalCtrl.dismiss(this.criteria);
    } else {
      this.dismiss();
    }
  }

  reset() {
    this.criteria = {
      name: '',
      categoryId: '',
      purchaseDate: '',
    };
  }
}
