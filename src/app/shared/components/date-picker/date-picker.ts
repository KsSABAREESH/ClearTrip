import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './date-picker.html',
  styleUrl: './date-picker.css',
})
export class DatePicker {
  @Output() closePicker = new EventEmitter<void>();
  @Output() dateSelected = new EventEmitter<Date>();

  today = new Date();
  currentMonth = new Date();
  days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  selectedDate: Date | null = null;

  constructor(private eRef: ElementRef) {}

  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.closePicker.emit();
    }
  }

  getMonthDays(date: Date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    let firstDay = new Date(year, month, 1).getDay();
    firstDay = (firstDay + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  }

  nextMonth() {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1,
      1
    );
  }

  prevMonth() {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() - 1,
      1
    );
  }

  selectDate(date: Date) {
    if (this.isPast(date)) return;

    this.selectedDate = date;
    this.dateSelected.emit(date);
  }

  isToday(date: Date): boolean {
    return date.toDateString() === this.today.toDateString();
  }

  isSelected(date: Date): boolean {
    return date.toDateString() === this.selectedDate?.toDateString();
  }

  getNextMonth() {
    return new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() + 1, 1);
  }

  isPast(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const check = new Date(date);
    check.setHours(0, 0, 0, 0);

    return check < today;
  }
}
