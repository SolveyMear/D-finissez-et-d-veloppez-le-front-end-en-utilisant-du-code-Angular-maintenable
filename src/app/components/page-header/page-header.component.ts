import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Stat } from '../../models/stat.model';
import { StatComponent } from '../stat/stat.component';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule, StatComponent],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.scss'
})
export class PageHeaderComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) stats!: Stat[];
}
