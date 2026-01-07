import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { filter, Observable } from 'rxjs';
import { DataService } from 'src/app/services/data.service';
import { TaskFilters } from 'src/app/shared/models/task';

@Component({
  selector: 'app-filtros',
  templateUrl: './filtros.component.html',
  styleUrls: ['./filtros.component.css']
})
export class FiltrosComponent implements OnInit {

  @Input() devOptions: string[] = [];
  @Input() clienteOptions: string[] = [];
  @Input() tipoOptions: string[] = [];
  @Input() suporteOptions: string[] = []

  @Output() filtersChanged = new EventEmitter<TaskFilters>();

  filters: TaskFilters = {}
  dataInicio = Date 
  dataFim = Date 


  constructor( private dataService:  DataService) { }  

  ngOnInit(): void {
  }

  onMultChange(valor: string){
    this.filters.texto = valor
    this.emitFilters();
  }

  onTipoChange(event: Event){
    const valor = (event.target as HTMLSelectElement).value;
    this.filters.status = valor || undefined
    this.emitFilters();

  }

  onDevChange(event: Event){
    const valor = (event.target as HTMLSelectElement).value;
    this.filters.desenvolvedor = valor || undefined
    this.emitFilters(); 
  }

  onClienteChange(event: Event){
    const valor = (event.target as HTMLSelectElement).value;
    this.filters.cliente = valor || undefined
    this.emitFilters();
  }

  onSuporteChange(event: Event){
    const valor = (event.target as HTMLSelectElement).value;
    this.filters.nome_do_suporte = valor || undefined
    this.emitFilters();
  }

  onDataInicioChange(dataInicio: Date){
    this.filters.dataInicio = dataInicio 
    this.sendDates();
  }

  onDataFimChange(dataFim: Date){
    this.filters.dataFim = dataFim
    this.sendDates();
  }

  sendDates(){
    this.emitFilters()
  }

  emitFilters(){
    this.filtersChanged.emit({...this.filters})
  }


}
