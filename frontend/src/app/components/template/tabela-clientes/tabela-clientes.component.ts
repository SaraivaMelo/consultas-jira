import { AfterViewInit, Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ClientesTotal } from 'src/app/shared/models/clienteTotal';
import { Task } from 'src/app/shared/models/task';

@Component({
  selector: 'app-tabela-clientes',
  templateUrl: './tabela-clientes.component.html',
  styleUrls: ['./tabela-clientes.component.css']
})
export class TabelaClientesComponent implements AfterViewInit {

  displayedColumns: string[] = [ 'cliente', 'totalTarefas']

  dataSource = new MatTableDataSource<ClientesTotal>();

  private _tasks: Task[] = []

  @Input() set tasks(value: Task[]){
    this._tasks = value || [];
    this.calcularPorcliente() 
  }

  @ViewChild('paginator') paginator!: MatPaginator

  get tasks(): Task[]{
    return this._tasks
  }


  private calcularPorcliente(): void{
    const cont: Record<string, number> = {}
    for( const task of this.tasks){
      const cliente = task.cliente || "Não Informado"
      cont[cliente] = (cont[cliente] || 0) + 1
    }

    const resultado: ClientesTotal[] = Object.keys(cont).map( cliente =>({
      cliente: cliente,
      totalTarefas: cont[cliente]
    }))

    this.dataSource.data = resultado
  }



  constructor() { }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    if(this.paginator){
      this.dataSource.paginator = this.paginator
    }
  }

}
