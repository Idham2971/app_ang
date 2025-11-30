import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {

  http = inject(HttpClient);
  userList: any[] = [];

  ngOnInit(): void {
    this.getUser();
  }


getUser() {
  this.http.get('https://jsonplaceholder.typicode.com/users').subscribe((res:any) =>{
    this.userList = res;
  })
}

}
