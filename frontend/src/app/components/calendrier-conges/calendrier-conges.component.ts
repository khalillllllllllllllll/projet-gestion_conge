import { Component, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { Calendar } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

@Component({
  selector: 'app-calendrier-conges',
  template: '<div #calendarContainer></div>',
  styles: [`
    #calendarContainer {
      margin: 20px;
    }
  `]
})
export class CalendrierCongesComponent implements AfterViewInit {
  @ViewChild('calendarContainer') calendarContainer!: ElementRef;
  private calendar!: Calendar;

  ngAfterViewInit() {
    this.initCalendar();
  }

  private initCalendar(): void {
    this.calendar = new Calendar(this.calendarContainer.nativeElement, {
      plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
      initialView: 'dayGridMonth',
      headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay'
      },
      events: [
        { title: 'Congé Payé', start: new Date() }
      ],
      editable: true,
      selectable: true
    });

    this.calendar.render();
  }
}