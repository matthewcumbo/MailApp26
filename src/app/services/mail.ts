import { Service } from '@angular/core';

@Service()
export class Mail {

    public emailList:any[] = []; 
    public iconList:string[] = [];
    public statusList:string[] = [];
    public filteredList:any[] = [];

    constructor(){
        this.loadEmails();
    }

    loadEmails():any[]{
        this.emailList = [
            {
                id:1,
                subject:"Hello",
                from:"Joe Bog",
                fromEmail:"joeborg@gmail.com",
                message:"asdf qwerty",
                status:0,
                icon:0
            },
            {
                id:2,
                subject:"Second email",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:0,
                icon:0
            },
        ];

        return this.emailList;
    }

    loadStatuses():string[]{
        this.statusList = ["unread","read","sent","favourites","archived","deleted","spam"];
        return this.statusList;
    }

    loadIcons():string[]{
        this.iconList = ["mail","mail-open","paper-plane","heart","archive","trash","warning"];
        return this.iconList;
    }
}
