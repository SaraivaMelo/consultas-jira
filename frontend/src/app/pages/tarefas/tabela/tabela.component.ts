import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { DataService } from 'src/app/services/data.service';
import { Task } from 'src/app/shared/models/task';

@Component({
  selector: 'app-tabela',
  templateUrl: './tabela.component.html',
  styleUrls: ['./tabela.component.css']
})
export class TabelaComponent implements OnInit {
  
  displayedColumns: string[] = [
    'projeto', 'tarefa', 'descricao', 'modulo', 'tipo', 'prioridade', 
    'dev', 'criada', 'atualizada', 'resolvida', 'status', 'sprint','suporte', 'cliente']

    dataSource = new MatTableDataSource<Task>();
    
    @ViewChild('paginator') paginator!: MatPaginator;
    
    @Input() set task(value: Task[]){
      this.dataSource.data = value 
      
      if(this.paginator){
        this.dataSource.paginator = this.paginator
      }
      
    }
    

    ngOnInit(): void {}

    ngAfterViewInit(){

      this.dataSource.paginator = this.paginator

    }



}
