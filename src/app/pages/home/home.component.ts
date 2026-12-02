import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OlympicStatistics } from '../../models/olympic-statistics.model';
import { OlympicService, OlympicServiceError } from '../../services/olympic.service';
import { Stat } from 'src/app/models/stat.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  public readonly titlePage = 'Medals per Country';
  public statistics: OlympicStatistics | null = null;
  public stats: Stat[] = [];
  public error: string | null = null;

  private readonly destroyRef = inject(DestroyRef);
  
  constructor(
    private readonly router: Router,
    private readonly olympicService: OlympicService
  ) { }

  ngOnInit(): void {
    this.olympicService.getOlympicStatistics()
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe({
      next: (statistics) => {
        this.statistics = statistics;
        this.stats = [
          { label: 'Number of countries', value: statistics.totalCountries },
          { label: 'Number of Olympic Games', value: statistics.totalOlympicGames }
        ];
      },
      error: (error: unknown) => {
        this.error = this.getErrorMessage(error);
      }
    });
  }

  navigateToCountry(country: string): void {
    this.router.navigate(['/country', country]);
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof OlympicServiceError || error instanceof HttpErrorResponse) {
      return error.message;
    }
    return 'Unable to load Olympic data. Please try again later.';
  }
}
