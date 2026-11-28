import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { EntityParamDto, SourceParamDto } from './dto/event-param.dto';

/** Convierte un query param a entero >= 0; si no es valido se ignora. */
function toNonNegativeInt(value?: string): number | undefined {
  if (value === undefined) return undefined;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  registerEvent(@Body() dto: CreateEventDto) {
    return this.eventsService.registerEvent(dto);
  }

  // MANTENIMIENTO PERFECTIVO: paginacion y orden opcionales.
  // Sin parametros se comporta igual que antes (devuelve todo, ascendente).
  // Ej: GET /events?limit=10&offset=0&order=desc
  @Get()
  findAll(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
    @Query('order') order?: string,
  ) {
    return this.eventsService.findAll({
      limit: toNonNegativeInt(limit),
      offset: toNonNegativeInt(offset),
      order: order?.toLowerCase() === 'desc' ? 'desc' : 'asc',
    });
  }

  @Get('source/:source')
  findBySource(@Param() params: SourceParamDto) {
    return this.eventsService.findBySource(params.source);
  }

  @Get('entity/:entity')
  findByEntity(@Param() params: EntityParamDto) {
    return this.eventsService.findByEntity(params.entity);
  }
}
