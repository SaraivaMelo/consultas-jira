import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Task, TaskFilters } from '../shared/models/task';
// import { TaskFilters,} from '../pages/tarefas/filtros/TaskFilters';


@Injectable({
  providedIn: 'root'
})
export class DataService {

  private apiURL = 'http://localhost:8000/data/'
  
  constructor(private http: HttpClient) { }

  getData(): Observable<Task[]>{
    return this.http.get<Task[]>(this.apiURL)
  }

  searchTasks(filters: TaskFilters): Observable<Task[]>{

    let params =  new HttpParams();

    Object.entries(filters).forEach( ([key, value]) =>{
      if(value){

        if(value instanceof Date){
          value = value.toISOString().split('T')[0]
        } 
        
        if (Array.isArray(value)){
          value = value[0]
        }

        params = params.set(key, value)
      }
    })
    console.log("No service do angular: ", params.toString())

    return this.http.get<Task[]>(this.apiURL, { params })
  }
}

