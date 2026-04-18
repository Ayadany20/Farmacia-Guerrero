import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MedicinesService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.medicamento.create({
      data: {
        nombre: data.nombre,
        caducidad: new Date(data.caducidad),
        latitud: parseFloat(data.latitud),
        longitud: parseFloat(data.longitud),
        precio: parseFloat(data.precio),
        stock: parseInt(data.stock),
        descripcion: data.descripcion,
        categoria: data.categoria,
      },
    });
  }

  async findAll() {
    return this.prisma.medicamento.findMany();
  }

  async findOne(id: number) {
    const med = await this.prisma.medicamento.findUnique({ where: { id } });
    if (!med) throw new NotFoundException('Medicamento no encontrado');
    return med;
  }

  // ✨ NUEVO: Método para actualizar (UPDATE)
  async update(id: number, data: any) {
    // Primero verificamos si existe para lanzar un error claro si no
    await this.findOne(id); 

    return this.prisma.medicamento.update({
      where: { id },
      data: {
        ...data,
        // Validamos y convertimos tipos solo si vienen en la petición
        caducidad: data.caducidad ? new Date(data.caducidad) : undefined,
        latitud: data.latitud ? parseFloat(data.latitud) : undefined,
        longitud: data.longitud ? parseFloat(data.longitud) : undefined,
        precio: data.precio ? parseFloat(data.precio) : undefined,
        stock: data.stock ? parseInt(data.stock) : undefined,
      },
    });
  }

  async remove(id: number) {
    // Verificamos antes de borrar
    await this.findOne(id);
    return this.prisma.medicamento.delete({ where: { id } });
  }
}