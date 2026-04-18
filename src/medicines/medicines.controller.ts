import { Controller, Get, Post, Body, Param, Delete, UseGuards, Patch } from '@nestjs/common'; 
import { MedicinesService } from './medicines.service';
import { AuthGuard } from '../auth/auth.guard'; 

@UseGuards(AuthGuard) 
@Controller('medicines')
export class MedicinesController {
  constructor(private readonly medicinesService: MedicinesService) {}

  // 1. CREATE: POST /medicines
  @Post()
  create(@Body() body: any) {
    return this.medicinesService.create(body);
  }

  // 2. READ ALL: GET /medicines
  @Get()
  findAll() {
    return this.medicinesService.findAll();
  }

  // 3. READ ONE: GET /medicines/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.medicinesService.findOne(+id);
  }

  // 4. UPDATE: PATCH /medicines/:id
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.medicinesService.update(+id, body);
  }

  // 5. DELETE: DELETE /medicines/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.medicinesService.remove(+id);
  }
}