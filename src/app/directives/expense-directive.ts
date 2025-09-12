import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appExpenseDirective]',
  standalone: false
})
export class ExpenseDirective implements OnInit {
@Input('appExpenseDirective')  amount:number=0;
  constructor(private el:ElementRef) { }

ngOnInit(): void {
    if (this.amount > 5000) {
      this.el.nativeElement.style.color = 'blue';
      this.el.nativeElement.style.fontWeight = 'bold';
    } else if (this.amount < 100) {
      this.el.nativeElement.style.color = 'green';
      this.el.nativeElement.style.fontStyle = 'italic';
    }
}

}
