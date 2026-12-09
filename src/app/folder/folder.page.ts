import type {OnInit, DoCheck} from '@angular/core';
import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonItemSliding, IonList, IonItemOptions, IonItemOption, IonIcon, IonItem, IonLabel, IonFab, IonFabButton } from '@ionic/angular';

import { Mail } from '../services/mail';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  imports: [IonFabButton, IonFab, IonLabel, IonItem, IonIcon, IonItemOption, IonItemOptions, IonList, IonItemSliding, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent],
})
export class FolderPage implements OnInit,DoCheck {
  readonly folder = input.required<string>();

  private mailService = inject(Mail);
  private router = inject(Router);
  
  public iconList:string[] = [];
  public statusList:string[] = [];
  public emailList:any[] = [];
  public filteredList:any[] =[];

  ngOnInit():void{
    this.iconList = this.mailService.loadIcons();
    this.statusList = this.mailService.loadStatuses();
    console.log(this.iconList);
    console.log(this.statusList);

    this.emailList = this.mailService.emailList;
    console.log(this.emailList);

    console.log(this.folder());

    this.filteredList = this.mailService.filterEmails(this.folder());
    console.log(this.filteredList);
  }
  
  ngDoCheck():void{
    this.filteredList = this.mailService.filterEmails(this.folder());
  }

  setStatus(emailId:number, statusId:number):void{
    // console.log(emailId);
    // console.log(statusId);

    this.mailService.setStatus(emailId, statusId);
    
  }

  newMessage():void{
    this.router.navigate(['/new-message']);
  }

  
  
}
