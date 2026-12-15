import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { QuerySearch } from '@daytask/types';


@Injectable()
export class TasksService {
  constructor(
    private prisma: PrismaService,
  ) {}

  private readonly taskInclude = {
    members: { select: { id: true, fullName: true, imageUrl: true } },
    author: { select: { id: true, fullName: true, imageUrl: true } },
  } as const;

  async createTask(createTaskDto: CreateTaskDto, authorId: string) {
    const { memberIds, tzOffset, ...rest } = createTaskDto;
    return this.prisma.task.create({
      data: {
        ...rest,
        authorId,
        members: {
          connect: memberIds.map((id) => ({ id })),
        },
      },
      include: this.taskInclude,
    });
  }

async findMyTasksForProfile(authorId: string, qnt: number = 3) {
  const take = Math.min(Math.max(qnt, 1), 30);
  return this.prisma.task.findMany({
    where: { authorId },
    include: this.taskInclude,
    take,
    orderBy: { createdAt: "desc" },
  });
}

  async findAllTask() {
    const tasks = await this.prisma.task.findMany({
      include: this.taskInclude,
    });
    return tasks;
  }

  async findAllMyTasks(authorId: string, qnt: number = 8) {
    const take = Math.min(Math.max(qnt, 1), 30);

    return this.prisma.task.findMany({
      where: { OR: [{ authorId }, { members: { some: { id: authorId } } }] },
      select: { id: true, title: true, isCompleted: true },
      orderBy: { date: "desc" },
      take,
    });
  }

  async findCompletedTasks(qnt:number=4) {
    const tasks=await  this.prisma.task.findMany({
      where: {
        isCompleted: true,
      },
      take:qnt,
      include: this.taskInclude,
    });
    return tasks;
  }

  findCompletedTasksFromStart() {
    return this.prisma.task.findMany({
      where: {
        isCompleted: true,
      },
      include: this.taskInclude,
      orderBy:{
        date:"desc"
      },
      take:3
    });
  }

  async findPendingTasks(qnt:number = 4) {
    const tasks=await this.prisma.task.findMany({
      where: {
        isCompleted: false,
      },
      include: this.taskInclude,
      take:qnt
    });

    return tasks;
  }

  findPendingTasksFromStart() {
    return this.prisma.task.findMany({
      where: {
        isCompleted: false,
      },
      include: this.taskInclude,
      orderBy:{
        date:"desc"
      },
      take:3
    });
  }

  async myTasks(id: string, date?: string) {
    if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new BadRequestException('Date must be in YYYY-MM-DD format');
    }

    const targetDate = date ?? new Date().toISOString().split('T')[0];

    return this.prisma.task.findMany({
      where: {
        date: targetDate,
        OR: [
          { authorId: id },
          { members: { some: { id } } },
        ],
      },
      include: this.taskInclude,
      orderBy: { time: 'desc' },
    });
  }

  async findOneTask(id: string) {
    const task = await this.prisma.task.findUnique(
      {
        where:{id},
        select:{title:true, details:true, date:true, time:true, isCompleted:true, percentage:true, subtask:true, members:{
          select:{imageUrl:true, fullName:true}
        }}
      
      });
    if(!task) throw new NotFoundException("Task not found!");
    return task;
  }
//  title: query.title ? { contains: query.title, mode: 'insensitive' } : undefined,
  async searchTasks(query:QuerySearch){
    const tasks = await this.prisma.task.findMany({
      where:{
        title:query.title? {contains:query.title, mode:"insensitive"}: undefined,
        details:query.details?{contains:query.details, mode:'insensitive'}:undefined,
        date:{
          gte:query.dateFrom || undefined, 
          lte:query.toDate || undefined,
        }
      }
    })

    return tasks;
  }
  
  update(id: number, updateTaskDto: UpdateTaskDto) {
    return `This action updates a #${id} task`;
  }

  remove(id: number) {
    return `This action removes a #${id} task`;
  }
}