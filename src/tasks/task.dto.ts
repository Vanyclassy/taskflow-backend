import { PartialType, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TaskStatus } from './constants/task-status.enum';
import { TaskPriority } from './constants/task-priority.enum';

export class CreateTaskDto {
  @ApiProperty({ example: 'Написать тесты' })
  title!: string;

  @ApiPropertyOptional({ example: 'Покрыть тестами контроллеры' })
  description?: string;

  @ApiProperty({ example: 1 })
  columnId!: number;

  @ApiPropertyOptional({ enum: TaskPriority, default: TaskPriority.MEDIUM })
  priority?: TaskPriority;

  @ApiPropertyOptional({ example: ['tech', 'backend'] })
  tags?: string[];
}

export class UpdateTaskDto extends PartialType(CreateTaskDto) {
  @ApiPropertyOptional({ enum: TaskStatus })
  status?: TaskStatus;
}
