import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UsersService } from "@users/user.service";
import { UserRole } from "@users/user-role.enum";
import { DeepPartial, Repository } from "typeorm";
import { Recruiter } from "./recruiter.entity";
@Injectable()
export class RecruiterService {
  constructor(
    @InjectRepository(Recruiter) readonly recruiterRepository: Repository<Recruiter>,
    private userService: UsersService,
  ) {}

  async create(recruiter: DeepPartial<Recruiter>): Promise<Recruiter> {
    return await this.recruiterRepository.save(recruiter);
  }

  async findByUserId(userId: string): Promise<Recruiter> {
    const user = await this.userService.findById(userId);
    if (!user) throw new NotFoundException("User not found");
    if (user.role !== UserRole.PRO) throw new NotFoundException("User is not an employee");
    if (!user.recruiter) throw new NotFoundException("Recruiter profile not found");
    const recruiter = await this.recruiterRepository.findOne({ where: { user: { id: userId } } });
    if (!recruiter) throw new NotFoundException("Recruiter not found");
    return recruiter;
  }

  async getRecruiterDetails(userId: string) {
    const recruiter = await this.recruiterRepository.findOne({
      where: { user: { id: userId } },
      relations: ["user"],
    });

    if (!recruiter) {
      throw new NotFoundException("Recruiter not found");
    }

    return {
      companyName: recruiter.companyName,
      userId: recruiter.user.id,
      email: recruiter.user.email,
    };
  }

  async updateRecruiterEmail(userId: string, newEmail: string) {
    return await this.userService.requestEmailChange(userId, newEmail, UserRole.PRO);
  }
}
