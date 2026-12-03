import { CommonModule } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { LineChartComponent } from '../../components/line-chart/line-chart.component';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { CountryStatistics } from '../../models/olympic-statistics.model';
import { OlympicService } from '../../services/olympic.service';
import { CountryComponent } from './country.component';

describe('CountryComponent', () => {
  let component: CountryComponent;
  let fixture: ComponentFixture<CountryComponent>;
  let olympicService: jasmine.SpyObj<OlympicService>;

  beforeEach(async () => {
    olympicService = jasmine.createSpyObj<OlympicService>(
      'OlympicService',
      ['getCountryStatistics']
    );
    olympicService.getCountryStatistics.and.returnValue(of({
      country: 'Italy',
      totalEntries: 3,
      totalMedals: 96,
      totalAthletes: 1128,
      years: [2012, 2016, 2020],
      medalsByYear: [28, 28, 40]
    } satisfies CountryStatistics));

    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterTestingModule, LineChartComponent, PageHeaderComponent],
      declarations: [CountryComponent],
      providers: [
        { provide: OlympicService, useValue: olympicService },
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ countryName: 'Italy' })) }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CountryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and display the selected country statistics', () => {
    expect(component).toBeTruthy();

    // Le paramètre de route doit être transmis au service pour récupérer le bon pays.
    expect(olympicService.getCountryStatistics).toHaveBeenCalledWith('Italy');

    // Les trois statistiques calculées par le service doivent apparaître dans les composants app-stat.
    const displayedStats = Array.from(
      fixture.nativeElement.querySelectorAll('app-stat') as NodeListOf<HTMLElement>
    ).map((stat) => Array.from(stat.querySelectorAll('p'))
      .map((paragraph) => paragraph.textContent?.trim())
      .join(' '));

    expect(fixture.nativeElement.textContent).toContain('Italy');
    expect(displayedStats).toEqual([
      'Number of entries 3',
      'Total number of medals 96',
      'Total number of athletes 1128'
    ]);
  });
});
