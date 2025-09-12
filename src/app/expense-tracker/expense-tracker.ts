import { Component, OnInit } from '@angular/core';
import { expense, Expensetracker } from '../services/expensetracker';

@Component({
  selector: 'app-expense-tracker',
  standalone: false,
  templateUrl: './expense-tracker.html',
  styleUrl: './expense-tracker.css'
})
export class ExpenseTracker implements OnInit {
d:boolean=true
  title:string='';
  amount:number=0;
  expe:expense[]=[];


  constructor(private ex:Expensetracker){}

  ngOnInit(): void {
      this.expe=this.ex.getexpenses();
  }

  addexpense(){
    this.ex.addExpense({ title: this.title, amount: this.amount });
    this.expe=this.ex.getexpenses();
    this.title='';
    this.amount=0;
  }

  deleteexpense(i:number){
    this.ex.deleteexpense(i);
    this.expe=this.ex.getexpenses();
  }

}
