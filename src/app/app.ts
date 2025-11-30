import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DataBinding } from './shared/data-binding/data-binding';
import { Home } from './shared/home/home';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, DataBinding,Home],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal("Belajar angular");


  ngOnInit(): void {
    initFlowbite();
  }
}
function initFlowbite() {
  throw new Error('Function not implemented.');
}

