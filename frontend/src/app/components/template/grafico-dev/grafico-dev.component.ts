import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnInit, SimpleChanges, ViewChild, } from '@angular/core';
import {  TooltipItem, Chart, registerables} from 'chart.js';
import { DevTotal } from 'src/app/shared/models/devTotal';
import { Task } from 'src/app/shared/models/task';

Chart.register(...registerables)
@Component({
  selector: 'app-grafico-dev',
  templateUrl: './grafico-dev.component.html',
  styleUrls: ['./grafico-dev.component.css']
})
export class GraficoDevComponent implements OnInit, AfterViewInit, OnChanges{

 @ViewChild('devChart') chartRef!: ElementRef<HTMLCanvasElement>
 @Input() data: DevTotal[] = []

 private chart!: Chart;

 
 private createChart():void {
  const ctx = this.chartRef.nativeElement.getContext('2d')!

  const isDarkMode = document.documentElement.classList.contains('dark') || 
  window.matchMedia('(prefers-color-scheme: dark)').matches;

  const textColor = isDarkMode ? '#d1d5db' : '#374151' 
  const gridColor = isDarkMode ? '#374151' : '#e7e5eb'

  const labels = this.data.map( d => d.desenvolvedor) 
  const values = this.data.map( d => d.totalTarefas) 

  const gradient = ctx?.createLinearGradient(0, 0, 400, 0)
  gradient?.addColorStop(0, '#3b82f6')
  gradient?.addColorStop(1, '#8b5cf6')
 
  this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Tarefas Entregues',
          data: values,
          backgroundColor: gradient,
          hoverBackgroundColor: '#2563eb',
          borderRadius: 6,
          maxBarThickness: 32
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx: TooltipItem<'bar'> ) => `${ctx.parsed.x} tarefas concluídas`
            },
            backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
            titleColor: isDarkMode ? '#f3f4f6' : '#111827',
            bodyColor: isDarkMode ? '#d1d5db' : '#4b5563',
            borderColor: gridColor,
            borderWidth: 1,
            padding: 12,
            displayColors: false
          }
        },
        scales: {
          x: {
            grid: {
              color: gridColor,
            }, 
            border:{
              display: true,
              dash: [2, 4]
            },
            ticks: {
              color: textColor
            },
            title: {
              display: true,
              text: 'Quantidade de Tarefas',
              color: textColor
            }
          },
          y: {
            grid: { display: false },
            ticks: {
              color: textColor,
              font: { size: 12, weight: '500' }
            }
          }
        },
        onClick: () => {
          console.log('Drill down triggered');
        }
      }
    })
}

  private updateChart(){
  this.chart.data.labels = this.data.map(d => d.desenvolvedor)
  this.chart.data.datasets[0].data = this.data.map(d => d.totalTarefas)
  this.chart.update()

 }

 ngAfterViewInit(): void {
      this.createChart()
 }

ngOnInit(): void {
  
}

 ngOnChanges(changes: SimpleChanges): void {
   if (changes['data'] && this.chart){
    this.updateChart()
   }
 }


}
