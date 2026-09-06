import { Component } from "@angular/core";
import { MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Inject } from "@angular/core";
import { MatDialogModule } from '@angular/material/dialog';

@Component({
    standalone:true,
    imports: [MatDialogModule],
    templateUrl: './error.component.html'
})
export class ErrorComponent{
    constructor(@Inject(MAT_DIALOG_DATA) public data: { message: string }){}
}