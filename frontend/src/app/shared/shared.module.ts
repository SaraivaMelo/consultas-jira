import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';

//Angular Material
import { MatToolbarModule } from '@angular/material/toolbar'
import { MatSidenavModule } from '@angular/material/sidenav'
import { MatListModule } from '@angular/material/list'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatAutocompleteModule } from '@angular/material/autocomplete'
import { MatDatepickerModule } from '@angular/material/datepicker'
import { MatNativeDateModule } from '@angular/material/core'
import { MatInputModule}  from '@angular/material/input'
import { MatIconModule }  from '@angular/material/icon'
import { MatSelectModule }  from '@angular/material/select'
import { MatTableModule }  from '@angular/material/table'
import { MatPaginatorModule } from '@angular/material/paginator'
import { MatSortModule } from '@angular/material/sort'
import { MatTooltipModule } from '@angular/material/tooltip'
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { LoadingComponent } from './loading/loading.component'


@NgModule({
  declarations: [
    LoadingComponent
  ],
  imports: [
    CommonModule,
    NgChartsModule
  ],
  exports:[
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule,
    MatTableModule,
    MatPaginatorModule, 
    MatSortModule,
    MatTooltipModule,
    NgChartsModule,
    LoadingComponent
  ],
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'pt-BR'}
  ]
})
export class SharedModule { }
