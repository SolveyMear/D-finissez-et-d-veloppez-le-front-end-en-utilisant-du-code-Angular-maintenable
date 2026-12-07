import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { PieChartComponent } from '../../components/pie-chart/pie-chart.component';
import { OlympicStatistics } from '../../models/olympic-statistics.model';
import { OlympicService } from '../../services/olympic.service';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    const olympicService = jasmine.createSpyObj<OlympicService>(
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

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should display the service results and navigate when a country is selected', () => {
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

    const router = TestBed.inject(Router);
    const navigate = spyOn(router, 'navigate');
    const pieChart = fixture.debugElement.query(By.directive(PieChartComponent))
      .componentInstance as PieChartComponent;

    pieChart.countrySelected.emit('Italy');

    expect(navigate).toHaveBeenCalledWith(['/country', 'Italy']);
  });
});
