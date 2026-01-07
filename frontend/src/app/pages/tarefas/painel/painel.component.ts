import { Component, OnDestroy, OnInit } from '@angular/core';
import { BehaviorSubject, debounce, debounceTime, distinctUntilChanged, filter, Observable, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { DataService } from 'src/app/services/data.service';
import { ClientesTotal } from 'src/app/shared/models/clienteTotal';
import { DevTotal } from 'src/app/shared/models/devTotal';
import { Task, TaskFilters } from 'src/app/shared/models/task';

@Component({
  selector: 'app-painel',
  templateUrl: './painel.component.html',
  styleUrls: ['./painel.component.css']
})
export class PainelComponent implements OnInit, OnDestroy {

  loading = false
  tasks: Task[] = []

  devOptions: string[] = []
  clienteOptions: string[] = [];
  tipoOptions: string[] = [];
  suporteOptions: string[] = []
  devTotals: DevTotal[] = []
  clienteTotals: ClientesTotal[] = []

  private filters$ = new BehaviorSubject<TaskFilters>({})
  private destroy$ = new Subject<void>()

  constructor( private dataService: DataService) { }

  ngOnInit(): void {

    this.filters$.pipe(
    
      debounceTime(400),
    
      distinctUntilChanged( (a, b) => JSON.stringify(a) === JSON.stringify(b) ),

      tap(() => this.loading = true),
    
      switchMap( filters => {
        
        const cleanedFilters = Object.fromEntries(
          Object.entries(filters).filter( ( [_, value]) => value !== undefined && value !== '')
        ) as TaskFilters;

         console.log('Chamando API com:', cleanedFilters)

        return  this.dataService.searchTasks(cleanedFilters) 
      }

      ),
    
      takeUntil(this.destroy$)
    
    ).subscribe( resultado => { 
      
      this.tasks = resultado 

      this.clienteTotals = this.calcularPorCliente(this.tasks)

      this.devTotals = this.calularPorDev(this.tasks)
      
      this.devOptions = Array.from(new Set(this.tasks.map( t => t.desenvolvedor?.trim()).filter(valor => valor)))
      this.clienteOptions = Array.from(new Set(this.tasks.map( t => t.cliente?.trim()).filter(valor => valor )))
      this.tipoOptions = Array.from(new Set(this.tasks.map( t => t.tipo_tarefa?.trim()).filter(valor => valor)))
      this.suporteOptions = Array.from(new Set(this.tasks.map( t => t.nome_do_suporte?.trim()).filter(valor => valor)))

      this.loading = false
    } )


  }

  private calularPorDev(tasks: Task[]): DevTotal[]{

    const cont: Record<string, number> = {}

    for (const task of tasks){
      const dev = task.desenvolvedor?.trim() || "Não informado";
      cont[dev] = (cont[dev] || 0) + 1
    }
    
    const devTotals =  Object.entries(cont).map( ([ desenvolvedor, totalTarefas]) => ({
      desenvolvedor, 
      totalTarefas
    }))

    devTotals.sort( (a, b) => b.totalTarefas - a.totalTarefas)
    
    return devTotals.slice(0, 10)
  }


  private calcularPorCliente(tasks: Task[]): ClientesTotal[]{

    const cont: Record<string, number> = {}

    for (const task of tasks){
      const client = task.cliente?.trim() || "Não informado";
      cont[client] = (cont[client] || 0) + 1
    }
    
    const clienteTotals =  Object.entries(cont).map( ([ cliente, totalTarefas]) => ({
      cliente, 
      totalTarefas
    }))

    clienteTotals.sort( (a, b) => b.totalTarefas - a.totalTarefas)
    
    return clienteTotals.slice(0, 10)

  }


  onFiltersChanged(filters: TaskFilters): void{
     console.log('Filtros recebidos:', filters)
    this.filters$.next(filters)
  }

  ngOnDestroy(): void {
    this.destroy$.next()
    this.destroy$.complete()
  }
}
