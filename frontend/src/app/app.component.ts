import { Component, OnInit } from '@angular/core';
import { DataService } from './services/data.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{

  data: any[] = []

  constructor( private dataService: DataService){}

  ngOnInit(): void {
    
    this.dataService.getData().subscribe(
      res => {
        console.log(res);
        this.data = res
      },
      err => console.error(err)
    )
  }
}
