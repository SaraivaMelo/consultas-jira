import { AfterContentInit, AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { Chart, TooltipItem } from 'chart.js';
import { ClientesTotal } from 'src/app/shared/models/clienteTotal';

@Component({
  selector: 'app-grafico-clientes',
  templateUrl: './grafico-clientes.component.html',
  styleUrls: ['./grafico-clientes.component.css']
})
export class GraficoClientesComponent implements OnInit, AfterViewInit, OnChanges, OnDestroy {

  @ViewChild('clienteChart') chartRef!:  ElementRef<HTMLCanvasElement>

  @Input() data: ClientesTotal[] = []
  
  private chart!: Chart
  
  private createChart(): void {
    const ctx = this.chartRef.nativeElement.getContext('2d')!

    const isDarkMode = document.documentElement.classList.contains('dark') ||
    window.matchMedia('(prefers-color-scheme: dark)').matches;

    const textColor = isDarkMode ? '#d1d5db' : '#374151'
    const gridColor = isDarkMode ? '#374151' : '#e7e5eb'

    const chartData = this.getChartData()

    const labels = chartData.map( c => c.cliente)
    const values = chartData.map( c => c.totalTarefas)

    const gradient = ctx?.createLinearGradient(0, 0, 400,0 )
    gradient?.addColorStop(0, '#10b981')
    gradient?.addColorStop(1, '#34d399')

    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: "Total de Clientes",
          data: values,
          backgroundColor: gradient,
          hoverBackgroundColor: "#2563eb",
          borderRadius: 6,
          maxBarThickness: 32
        }]
      },
      options:{
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins:{
          legend: { display: false },
          tooltip: {
             callbacks: {
              label: (ctx: TooltipItem<'bar'>) => 
              {
                const total = this.data.reduce( (acc, c) => acc + c.totalTarefas, 0)
                const value = ctx.parsed.x
                const percent = ( (value / total) * 100).toFixed(1)
                return `${value} tarefas • ${percent}%`
              }
             },
             backgroundColor: isDarkMode? '#1f2937' : '#ffffff',
             titleColor: isDarkMode ? '#f3f4f6' : '#111827',
             bodyColor: isDarkMode? '#d1d5db' : '#4b5563',
             borderColor: gridColor,
             borderWidth: 1,
             padding: 12,
             displayColors: false
          }
        },
        scales:{
          x: {
            beginAtZero: true,
            grid:{
              color: gridColor
            },
            border: {
              display: true,
              dash: [2, 4]
            },
            ticks:{
              color: textColor,
              precision: 0
            },
            title: {
              display: true,
              text: "Top 10 clientes por Nº de tarefas",
              color: textColor
            }
          },
          y: {
            grid:{ display: false },
            ticks: {
              color: textColor,
              font: { size: 12, weight: '500' }
            }
          }
        },
        onClick: () => {
          console.log("Clique realizado")
        }
      }
    })
  }

  private getChartData(){
    if(!this.data || this.data.length === 0){
      return []
    }
    return [...this.data].sort( (a, b) => b.totalTarefas - a.totalTarefas).slice(0, 10)
  }

  private updateChart(){
    const chartData = this.getChartData()

    this.chart.data.labels = chartData.map( c => c.cliente)
    this.chart.data.datasets[0].data = chartData.map(c => c.totalTarefas)
    this.chart.update()
  }


  constructor() { }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    if(this.data.length > 0){
      this.createChart()
    }

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.data.length > 0){
      if(this.chart){
        this.updateChart()
      }else if (this.chartRef){
        this.createChart()
      }
    }
  }

  ngOnDestroy(): void {
    this.chart?.destroy()
  }
  
}
