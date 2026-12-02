import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Stat } from '../../models/stat.model';
import { PageHeaderComponent } from './page-header.component';

describe('PageHeaderComponent', () => {
  let component: PageHeaderComponent;
  let fixture: ComponentFixture<PageHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageHeaderComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(PageHeaderComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'Medals per Country');
    fixture.componentRef.setInput('stats', [
      { label: 'Number of countries', value: 2 },
      { label: 'Number of Olympic Games', value: 3 }
    ] satisfies Stat[]);
    fixture.detectChanges();
  });

  it('should create and display the page title', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelector('h2')?.textContent).toContain('Medals per Country');
    expect(fixture.nativeElement.querySelectorAll('app-stat').length).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('Number of countries');
    expect(fixture.nativeElement.textContent).toContain('Number of Olympic Games');
  });
});
