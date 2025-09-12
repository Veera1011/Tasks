import { Component} from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';


@Component({
  selector: 'app-datetask',
  standalone: false,
  templateUrl: './datetask.html',
  styleUrl: './datetask.css'
})
export class Datetask {
   dateForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.dateForm = this.fb.group({
      startDate: [null],
      endDate: [{ value: null, disabled: true }]
    });


    this.dateForm.get('startDate')?.valueChanges.subscribe((start: Date) => {
      if (start) {
        
        const end = new Date(start);
        console.log(end)
        end.setDate(end.getDate() + 30);
        console.log(end)
        this.dateForm.get('endDate')?.setValue(end);
      }
    });
  }
}


