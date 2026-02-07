import { Component, OnInit } from '@angular/core';
import { EquipmentService } from '../services/EquipmentService';
import { Equipment } from '../models/equipment.model';
import { ModalController } from '@ionic/angular';
import { AddEquipmentComponent } from '../add-equipment/add-equipment.component';
import { Criteria, SearchModalComponent } from '../search-modal/search-modal.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  pageSize = 10;
  isLoading = false;
  isLoadingPage = false;
  equipment: Equipment[] = [];
  equipmentFullPage: Equipment[] = [];
  currentPage = 1;
  categoryFilter = '';
  statusFilter = '';
  isSearchResult = false;

  constructor(
    private service: EquipmentService,
    private modalCtrl: ModalController,
  ) {}

  ngOnInit(): void {
    this.isLoading = true;
    this.getEquipment().then(() => {
      this.isLoading = false;
    });
  }

  async getEquipment(action?: 'inc' | 'dec') {
    if (this.currentPage === 1 && action === 'dec') {
      this.service.showWarningToast('Cannot load page zero...');
      return;
    }
    if (action) {
      action === 'inc' ? this.currentPage++ : this.currentPage--;
    }
    try {
      const response = await this.service.getEquipment(
        this.currentPage,
        this.pageSize,
      );
      if (!response) throw new Error('Got no response from the server.');
      this.equipment = response;
      this.equipmentFullPage = response;
      this.filter();
    } catch (error: any) {
      console.error(error);
      this.service.showErrorToast(
        `Error on getting page ${this.currentPage}: ${error.statusText ?? error.message}`,
      );
      if (action) {
        action === 'inc' ? this.currentPage-- : this.currentPage++;
      }
    }
  }

  async getNextPage() {
    this.isLoadingPage = true;
    await this.getEquipment('inc');
    this.isLoadingPage = false;
  }

  async getPrevPage() {
    this.isLoadingPage = true;
    await this.getEquipment('dec');
    this.isLoadingPage = false;
  }

  onItemDeleted(event: Equipment) {
    console.log(event);
    this.equipment = this.equipment.filter(
      (item) => item.equipmentID !== event.equipmentID,
    );
  }

  async onRefresh(event: Equipment) {
    console.log(event);
    try {
      const response = await this.service.getEquipmentById(event.equipmentID);
      if (!response) throw new Error('Could not get updated item');
      const index = this.equipment.findIndex(
        (item) => item.equipmentID === event.equipmentID,
      );
      this.equipment[index] = response;
    } catch (error: any) {
      console.error(error);
      this.service.showErrorToast(error.StatusText ?? error.message);
    }
  }

  async onAddEquipment() {
    const modal = await this.modalCtrl.create({
      component: AddEquipmentComponent,
    });
    modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.isUpdate) {
      const page = Math.ceil(
        (data.newItem as Equipment).equipmentID / this.pageSize,
      );
      if (page === this.currentPage) {
        this.isLoadingPage = true;
        await this.getEquipment();
        this.isLoadingPage = false;
      }
    }
  }

  filter() {
    let filtered = [...this.equipmentFullPage];
    if (this.categoryFilter !== '') {
      filtered = filtered.filter(
        (item) => item.categoryId.toString() === this.categoryFilter,
      );
    }
    if (this.statusFilter !== '') {
      filtered = filtered.filter((item) => item.status === this.statusFilter);
    }
    this.equipment = filtered;
  }

  async openSearchModal() {
    const modal = await this.modalCtrl.create({
      component: SearchModalComponent,
    });
    modal.present();
    const { data } = await modal.onDidDismiss();
    if (data) {
      this.performSearch(data);
    }
  }

  async performSearch(criteria: Criteria) {
    console.log(criteria);
    this.isLoading = true;
    try {
      const results = await this.service.search(
        criteria.name,
        criteria.categoryId,
        criteria.purchaseDate,
      );
      this.equipment = results;
      this.isSearchResult = true;
    } catch (error) {
      this.service.showErrorToast('Search failed');
    } finally {
      this.isLoading = false;
    }
  }

  async clearSearch() {
    this.isSearchResult = false;
    this.currentPage = 1;
    await this.getEquipment(); // Go back to the normal paginated list
  }
}
