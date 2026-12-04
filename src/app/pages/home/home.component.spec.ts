import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { PieChartComponent } from '../../components/pie-chart/pie-chart.component';
import { OlympicStatistics } from '../../models/olympic-statistics.model';
import { OlympicService, OlympicServiceError } from '../../services/olympic.service';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let olympicService: jasmine.SpyObj<OlympicService>;

  beforeEach(async () => {
    olympicService = jasmine.createSpyObj<OlympicService>(
      'OlympicService',
      ['getOlympicStatistics']
    );
    olympicService.getOlympicStatistics.and.returnValue(of({
      totalCountries: 1,
      totalOlympicGames: 3,
      countries: ['Italy'],
      medalsByCountry: [96]
    } satisfies OlympicStatistics));

    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, PageHeaderComponent, PieChartComponent],
      declarations: [HomeComponent],
      providers: [{ provide: OlympicService, useValue: olympicService }]
    }).compileComponents();
  });

  it('should create and display the service results', () => {
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-page-header h2')?.textContent)
      .toContain('Medals per Country');

    const displayedStats = Array.from(
      fixture.nativeElement.querySelectorAll('app-page-header app-stat') as NodeListOf<HTMLElement>
    ).map((stat) => Array.from(stat.querySelectorAll('p'))
      .map((paragraph) => paragraph.textContent?.trim())
      .join(' '));

    expect(displayedStats).toEqual([
      'Number of countries 1',
      'Number of Olympic Games 3'
    ]);
    expect(fixture.nativeElement.querySelector('.country-navigation a')?.textContent).toContain('Italy');
  });

  it('should display a friendly message when loading fails because of a network error', () => {
    olympicService.getOlympicStatistics.and.returnValue(
      throwError(() => new OlympicServiceError('network', 'Technical network error'))
    );

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const alert = fixture.nativeElement.querySelector('[role="alert"]') as HTMLElement;
    expect(alert.textContent).toContain('Connexion impossible');
    expect(alert.textContent).not.toContain('Technical network error');
  });
});
