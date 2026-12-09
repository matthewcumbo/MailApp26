import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-new-message',
  templateUrl: './new-message.page.html',
  styleUrls: ['./new-message.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, FormsModule],
})
export class NewMessagePage {
  constructor() {}

  
}
