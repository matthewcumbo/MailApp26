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
                status:1,
                icon:1
            },
            {
                id:3,
                subject:"Deleted email",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:5,
                icon:5
            },
            {
                id:3,
                subject:"Email 3",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:2,
                icon:2
            },
            {
                id:4,
                subject:"Email 4",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:3,
                icon:3
            },
            {
                id:5,
                subject:"Email 5",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:4,
                icon:4
            },
            {
                id:6,
                subject:"Email 6",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:6,
                icon:6
            },
            {
                id:7,
                subject:"Email 7",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:1,
                icon:1
            },
            {
                id:8,
                subject:"Email 8",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:3,
                icon:3
            },
            {
                id:9,
                subject:"Email 9",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:3,
                icon:3
            },
            {
                id:10,
                subject:"Email 10",
                from:"Jane Doe",
                fromEmail:"janedoe@gmail.com",
                message:"poipoi hello",
                status:5,
                icon:5
            },
        ];

        return this.emailList;
    }

    filterEmails(folder:string):any[]{
        switch(folder){
            case "Inbox":
            {
                this.filteredList = this.emailList.filter(
                    x => x.status == 1 ||
                    x.status == 0 ||
                    x.status == 3
                );
                break;
            }
            case "Sent":
            {
                this.filteredList = this.emailList.filter(
                    x => x.status == 2
                );
                break;
            }
            case "Favorites":
            {
                this.filteredList = this.emailList.filter(
                    x => x.status == 3
                );
                break;
            }
            case "Archived":
            {
                this.filteredList = this.emailList.filter(
                    x => x.status == 4
                );
                break;
            }
            case "Deleted":
            {
                this.filteredList = this.emailList.filter(
                    x => x.status == 5
                );
                break;
            }
            case "Spam":
            {
                this.filteredList = this.emailList.filter(
                    x => x.status == 6
                );
                break;
            }
            default:
            {
                this.filteredList = this.emailList.filter(
                    x => x.status == 1 ||
                    x.status == 0 ||
                    x.status == 3
                );
                break;
            }
        }
        return this.filteredList;
    }

    loadStatuses():string[]{
        this.statusList = ["unread","read","sent","favourites","archived","deleted","spam"];
        return this.statusList;
    }

    loadIcons():string[]{
        this.iconList = ["mail","mail-open","paper-plane","heart","archive","trash","warning"];
        return this.iconList;
    }

    setStatus(emailId:number, statusId:number):void{
        this.emailList.find(x => x.id == emailId).status = statusId;
        this.emailList.find(x => x.id == emailId).icon = statusId;
    }
}
