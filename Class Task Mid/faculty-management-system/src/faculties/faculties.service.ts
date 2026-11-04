import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Faculty } from './entities/faculty.entity.js';
import { CreateFacultyDto } from './dto/create-faculty.dto.js';

@Injectable()
export class FacultiesService {
  findAll(): Promise<Faculty[]> {
    return this.facultyRepo.find();
  }
  constructor(
    @InjectRepository(Faculty)
    private readonly facultyRepo: Repository<Faculty>,
  ) { }

  async create(createFacultyDto: CreateFacultyDto) {
    const faculty = this.facultyRepo.create({
      Id: createFacultyDto.id,
      Name: createFacultyDto.name,
      expertise: createFacultyDto.expertise,
      noOfPublication: createFacultyDto.noOfPublication,
    });
    return this.facultyRepo.save(faculty);
  }
}
