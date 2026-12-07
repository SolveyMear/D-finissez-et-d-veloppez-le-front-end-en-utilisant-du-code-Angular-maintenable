import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges, ViewChild } from '@angular/core';
import Chart, {Plugin} from 'chart.js/auto';

const countryLabels: Plugin<'pie'> = {
  id: 'countryLabels',

  // Trace la ligne de repère et le nom du pays pour chaque part
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    const labels = (chart.data.labels ?? []) as string[];
    const meta = chart.getDatasetMeta(0);

    ctx.save();
    ctx.font = '12px sans-serif';
    ctx.fillStyle = '#555';
    ctx.strokeStyle = '#999';
    ctx.lineWidth = 1;
    ctx.textBaseline = 'middle';

    meta.data.forEach((arc, i) => {
      if (!chart.getDataVisibility(i)) {
        return;
      }
      const { x, y, startAngle, endAngle, outerRadius } =
        arc.getProps(['x', 'y', 'startAngle', 'endAngle', 'outerRadius'], true);

      const angle = (startAngle + endAngle) / 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const dir = cos >= 0 ? 1 : -1;

      const x1 = x + cos * outerRadius;
      const y1 = y + sin * outerRadius;
      const x2 = x + cos * (outerRadius + 14);
      const y2 = y + sin * (outerRadius + 14);
      const x3 = x2 + dir * 10;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y2);
      ctx.stroke();

      ctx.textAlign = dir === 1 ? 'left' : 'right';
      ctx.fillText(labels[i], x3 + dir * 4, y2, chart.width * 0.3);
    });
    ctx.restore();
  }
};

@Component({
  selector: 'app-pie-chart',
  standalone: true,
  imports: [],
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.scss']
})
export class PieChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() countries: string[] = [];
  @Input() medals: number[] = [];
  @Output() countrySelected = new EventEmitter<string>();
  @ViewChild('chartCanvas') private canvas!: ElementRef<HTMLCanvasElement>;

  private chart: Chart<'pie', number[], string> | null = null;

  ngAfterViewInit(): void {
    this.renderChart();
  }

  ngOnChanges(_changes: SimpleChanges): void {
    if (this.canvas) {
      this.renderChart();
    }
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  private renderChart(): void {
    this.chart?.destroy();
    this.chart = new Chart(this.canvas.nativeElement, {
      type: 'pie',
      data: {
        labels: this.countries,
        datasets: [{
          label: 'Medals',
          data: this.medals,
          backgroundColor: ['#0b868f', '#adc3de', '#7a3c53', '#8f6263', 'orange', '#94819d'],
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: { top: 30, bottom: 30, left: 90, right: 90 }
        },
        plugins: {
          legend: { display: false }
        },
        onClick: (event, elements) => {
          const index = elements[0]?.index;
          const country = index === undefined ? undefined : this.countries[index];
          if (country) {
            this.countrySelected.emit(country);
          }
        }
      },
      plugins: [countryLabels]
    });
  }

}
