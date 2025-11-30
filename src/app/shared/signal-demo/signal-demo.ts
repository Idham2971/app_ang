import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-signal-demo',
  imports: [],
  templateUrl: './signal-demo.html',
  styleUrl: './signal-demo.scss'
})
export class SignalDemo {

  count = signal<number>(0);
  countDouble = computed(()=> this.count() * 2) ;

  tambah() {
    this.count.update(currentCount => currentCount + 1);
  }

  reset() {
    this.count.set(0);
  }

  kurang() {
    this.count.update(currentCount => currentCount - 1);
  }
}

 
