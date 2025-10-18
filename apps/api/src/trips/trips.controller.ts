import { Controller, Get, Param } from '@nestjs/common';
import { TripsService } from './trips.service';

@Controller('trips')
export class TripsController {
  constructor(private readonly trips: TripsService) {}

  @Get()
  list() {
    return this.trips.findAll();
  }

  @Get(':id')
  byId(@Param('id') id: string) {
    return this.trips.findById(id);
  }
}
