import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedModule } from './shared/shared.module';
import { HeaderComponent } from './components/template/header/header.component';
import { FiltrosComponent } from './pages/tarefas/filtros/filtros.component'
import { TabelaComponent } from './pages/tarefas/tabela/tabela.component';
import { PainelComponent } from './pages/tarefas/painel/painel.component';
import { GraficoDevComponent } from './components/template/grafico-dev/grafico-dev.component';
import { TabelaDevComponent } from './components/template/tabela-dev/tabela-dev.component';
import { TabelaClientesComponent } from './components/template/tabela-clientes/tabela-clientes.component';
import { GraficoClientesComponent } from './components/template/grafico-clientes/grafico-clientes.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FiltrosComponent,
    TabelaComponent,
    PainelComponent,
    GraficoDevComponent,
    TabelaDevComponent,
    TabelaClientesComponent,
    GraficoClientesComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    SharedModule,
   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
