import { AfterViewInit, Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { DevTotal } from 'src/app/shared/models/devTotal';
import { Task } from 'src/app/shared/models/task';

@Component({
  selector: 'app-tabela-dev',
  templateUrl: './tabela-dev.component.html',
  styleUrls: ['./tabela-dev.component.css']
})
export class TabelaDevComponent implements AfterViewInit {

  displayedColumns: string[] = [ 'desenvolvedor', 'totalTarefas']
  
  dataSource = new MatTableDataSource<DevTotal>();

  private _tasks: Task[] = []

  @Input() set tasks(value: Task[]){
    this._tasks = value || []; 
    this.calularPorDev()
  }
  
  @ViewChild('paginator') paginator!: MatPaginator

  get tasks(): Task[]{
    return this._tasks
  }

  private calularPorDev(): void {
    const cont: Record<string, number> = {}

    for (const task of this.tasks){
      const dev = task.desenvolvedor || "Não informado";
      cont[dev] = (cont[dev] || 0) + 1
    }

    const resultado: DevTotal[] = Object.keys(cont).map(dev =>({
      desenvolvedor: dev,
      totalTarefas: cont[dev]
    }))

    this.dataSource.data = resultado
  }



  constructor() { }

  ngOnInit(): void {
  }

  ngAfterViewInit(){
    if(this.paginator){
      this.dataSource.paginator = this.paginator
    }
  }

}
