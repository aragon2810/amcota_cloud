import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ValidationErrorMap } from '../../model/wsresp.model';

@Component({
  selector: 'app-display-errors',
  templateUrl: './display-errors.component.html',
  styleUrls: ['./display-errors.component.scss']
})
export class DisplayErrorsComponent {
@Input()
formGroup!: FormGroup;
@Input()
controlName!: string;
}
