import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import {
  MicroserviceRequest,
  MicroserviceRequestDto,
  MicroserviceResponseDto,
} from '@app/sharedlib/microservice-dto';

@Controller()
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @MessagePattern('tasks.create')
  async create(@MicroserviceRequest() req: MicroserviceRequestDto) {
    const createTaskDto = await req.getAndValidateBody(CreateTaskDto);
    return MicroserviceResponseDto.statusCreatedFromData(
      await this.tasksService.create(createTaskDto),
    );
  }

  @MessagePattern('tasks.findAll')
  async findAll() {
    return MicroserviceResponseDto.statusOkFromData(
      await this.tasksService.findAll(),
    );
  }

  @MessagePattern('tasks.findOne')
  async findOne(@MicroserviceRequest() req: MicroserviceRequestDto) {
    return MicroserviceResponseDto.statusOkFromData(
      await this.tasksService.findOne(req.getParamInt('id')),
    );
  }

  @MessagePattern('tasks.update')
  async update(@MicroserviceRequest() req: MicroserviceRequestDto) {
    const updateTaskDto = await req.getAndValidateBody(UpdateTaskDto);
    return MicroserviceResponseDto.statusOkFromData(
      await this.tasksService.update(req.getParamInt('id'), updateTaskDto),
    );
  }

  @MessagePattern('tasks.remove')
  remove(@MicroserviceRequest() req: MicroserviceRequestDto) {
    return MicroserviceResponseDto.statusOkFromData(
      this.tasksService.remove(req.getParamInt('id')),
    );
  }
}
