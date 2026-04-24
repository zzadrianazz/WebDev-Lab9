import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';
import {Geolocation} from '@capacitor/geolocation';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class HomePage {
  coordinates:any = {};
  long:number = 0;
  lat:number = 0;
  constructor() {}

  async openGPS(){
    this.coordinates = await Geolocation.getCurrentPosition();
    console.log(this.coordinates);
    this.long = this.coordinates.coords.longitude;
    this.lat = this.coordinates.coords.latitude;

  }
}
