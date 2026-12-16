import { Controller, Get, Post, Body, Patch, Param, Delete, Query, DefaultValuePipe, ParseIntPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { QuerySearchDTO } from './dto/query-search.dto';

@Controller({path:'tasks', version:'1'})
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() createTaskDto: CreateTaskDto, @GetUser("id") authorId:string) {
    return this.tasksService.createTask(createTaskDto, authorId);
  }
  

  @Get()
  findAll() {
    return this.tasksService.findAllTask();
  }

  @Get('/my-tasks')
  findAllMyTasks(
    @GetUser('id') id: string,
    @Query('qnt', new ParseIntPipe({optional:true})) qnt: number,
  ) {
    return this.tasksService.findAllMyTasks(id, qnt);
  }

  @Get('completed')
  findCompletedTasks(@Query('qnt', new ParseIntPipe({optional:true})) qnt:number){
    return this.tasksService.findCompletedTasks();
  }

  @Get('completed/from-start')
  findCompletedTasksFromStart(){
    return this.tasksService.findCompletedTasksFromStart();
  }

  @Get("pending")
  findPendingTasks(@Query('qnt', new ParseIntPipe({optional:true})) qnt:number){
    return this.tasksService.findPendingTasks(qnt);
  }

  @Get("pending/from-start")
  findPendingTasksFromStart(){
    return this.tasksService.findPendingTasksFromStart();
  }

  @Get('/my-tasks')
  myTasks(@GetUser('id') id:string, @Query("date") date?:string){
    return this.tasksService.myTasks(id, date)
  }

  @Get("/for-profile")
  myTasksForProfile(@GetUser('id') id:string, @Query("quantity", new ParseIntPipe({optional:true})) quantity:number){
    return this.tasksService.findMyTasksForProfile(id, quantity);
  }

  @Get('search-tasks')
  searchTaks(@Query() query:QuerySearchDTO){
    return this.tasksService.searchTasks(query)
  }

  @Get(':id')
  findOneTask(@Param('id') id: string) {
    return this.tasksService.findOneTask(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(+id, updateTaskDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(+id);
  }
}
