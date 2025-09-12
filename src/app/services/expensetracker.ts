import { Injectable } from '@angular/core';

export interface expense{
  title:string;
  amount:number;
}

@Injectable({
  providedIn: 'root'
})
export class Expensetracker {

  ex:string='expense'
  constructor(){}

getexpenses():expense[]{
  const data=localStorage.getItem(this.ex);
  return data ? JSON.parse(data) as expense[] : [];
}

  addExpense(e:expense){
    const data =this.getexpenses();
    data.push(e);
    localStorage.setItem(this.ex,JSON.stringify(data));
    alert('expense added');
  }

  deleteexpense(i:number){
    const data=this.getexpenses();
    data.splice(i,1);
    localStorage.setItem(this.ex,JSON.stringify(data));
    alert('expense deleted');

  }
  
}
