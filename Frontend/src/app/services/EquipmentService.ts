import { Injectable, signal, computed } from '@angular/core';
import { Equipment } from '../models/equipment.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AlertController, ToastController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EquipmentService {
  baseUrl: string = 'http://localhost:37733/api/';
  private equipmentState = signal<Equipment[]>([]);
  loading = signal<boolean>(false);

  allEquipment = computed(() => this.equipmentState());

  constructor(
    private http: HttpClient,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
  ) {}

  private Get(url: string): Promise<any> {
    console.log(`%c GET: ${url}`, 'color: blue; font-weight: bold');
    return firstValueFrom(this.http.get(url));
  }

  private Post(url: string, body: any): Promise<any> {
    console.log(`%c POST: ${url}`, 'color: green; font-weight: bold');
    console.log(
      `%c Json: ${JSON.stringify(body)}`,
      'color: green; font-weight: bold',
    );
    return firstValueFrom(this.http.post(url, body));
  }

  private Put(url: string, body: any): Promise<any> {
    console.log(`%c PUT: ${url}`, 'color: purple; font-weight: bold');
    console.log(
      `%c Json: ${JSON.stringify(body)}`,
      'color: green; font-weight: bold',
    );
    return firstValueFrom(this.http.put(url, body));
  }

  private Delete(url: string): Promise<any> {
    console.log(`%c DELETE: ${url}`, 'color: red; font-weight: bold');
    return firstValueFrom(this.http.delete(url));
  }

  showToast(message: string, duration = 3000) {
    return this.showToastMain(message, duration);
  }

  showErrorToast(message: string, duration = 10000) {
    return this.showToastMain(message, duration, 'warning-outline', 'error');
  }

  showWarningToast(message: string, duration = 10000) {
    return this.showToastMain(message, duration, 'warning-outline', 'warning');
  }

  showSuccessToast(message: string, duration = 3000) {
    return this.showToastMain(
      message,
      duration,
      'thumbs-up-outline',
      'success',
    );
  }

  async hideCurentToast() {
    const toasts = await this.toastCtrl.getTop();
    if (toasts) {
      toasts.dismiss();
    }
  }

  private async showToastMain(
    message: string,
    duration = 3000,
    icon: string | undefined = undefined,
    cssClass: string = 'alert',
  ) {
    await this.hideCurentToast();
    return this.toastCtrl
      .create({
        message,
        duration,
        icon,
        cssClass,
        buttons: ['close'],
        position: 'bottom',
      })
      .then((toast) => toast.present());
  }

  async showConfirm(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: [
        {
          text: 'No',
          role: 'cancel',
          handler: () => false,
        },
        {
          text: 'Yes',
          role: 'confirm',
          handler: () => true,
          cssClass: 'confirm',
        },
      ],
    });
    await alert.present();
    const result = await alert.onDidDismiss();
    return result.role === 'confirm';
  }

  getEquipment(page: number, pageSize = 10) {
    const url = this.baseUrl + `Equipment?page=${page}&pageSize=${pageSize}`;
    return this.Get(url);
  }

  getEquipmentById(id: number) {
    const url = this.baseUrl + `Equipment/${id}`;
    return this.Get(url);
  }

  addEquipment(item: Equipment) {
    const url = this.baseUrl + 'Equipment';
    return this.Post(url, item);
  }

  updateEquipment(updatedItem: Equipment) {
    const url = this.baseUrl + `Equipment/${updatedItem.equipmentID}`;
    return this.Put(url, updatedItem);
  }

  deleteEquipment(id: number) {
    const url = this.baseUrl + `Equipment/${id}`;
    return this.Delete(url);
  }

  search(name?: string, category?: string, date?: string) {
    const url =
      this.baseUrl +
      `Equipment/search?name=${name}&category=${category}&date=${date}`;
    return this.Get(url);
  }
}
