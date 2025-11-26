import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { OffersService } from "@offers/services/offers.service";
import { UsersService } from "@users/user.service";
import { UserRole } from "@users/user-role.enum";
import { BaseService } from "_common/base/base.service";
import { AddressService } from "addresses/address.service";
import { DeepPartial, Repository } from "typeorm";
import { Candidate } from "./candidate.entity";
import { CandidateMapper } from "./candidate.mapper";
import { CandidatePublic } from "./dtos/candidate-public.dto";
import { UpdateCandidateDto } from "./dtos/update-candidate.dto";
@Injectable()
export class CandidateService extends BaseService<Candidate> {
  constructor(
    @InjectRepository(Candidate) readonly candidateRepository: Repository<Candidate>,
    private userService: UsersService,
    private candidateMapper: CandidateMapper,
    private offerService: OffersService,
    private addressService: AddressService,
  ) {
    super(candidateRepository);
  }

  async create(candidate: DeepPartial<Candidate>): Promise<Candidate> {
    return await this.candidateRepository.save(candidate);
  }

  async update(userId: string, candidateData: UpdateCandidateDto): Promise<Candidate> {
    const existingCandidate = await this.findByUserId(userId);

    // address needs to be transformed from string to address entity
    const { address, ...rest } = candidateData;
    if (address) {
      const addressEntity = await this.addressService.createFromAddressString(address);
      if (!addressEntity) throw new NotFoundException("Address not found");
      existingCandidate.address = addressEntity;
    }
    Object.assign(existingCandidate, rest);
    return this.candidateRepository.save(existingCandidate);
  }

  async findByUserId(userId: string): Promise<Candidate> {
    const user = await this.userService.findById(userId);
    if (!user) throw new NotFoundException("User not found");
    if (user.role !== UserRole.EMPLOYEE) throw new NotFoundException("User is not an employee");
    if (!user.candidate) throw new NotFoundException("Employee profile not found");
    const candidate = await this.candidateRepository.findOne({
      where: { user: { id: userId } },
      relations: ["user", "address"],
    });
    if (!candidate) throw new NotFoundException("Candidate not found");
    return candidate;
  }

  async findPublicByCandidateId(candidateId: string): Promise<CandidatePublic> {
    const candidate = await this.candidateRepository.findOne({ where: { id: candidateId } });
    if (!candidate) throw new NotFoundException("Candidate not found");
    return this.candidateMapper.toCandidatePublic(candidate);
  }

  async isComplete(userId: string): Promise<boolean> {
    const candidate = await this.findByUserId(userId);
    if (!candidate) throw new NotFoundException("Candidate not found");
    // todo : for now we just check one field
    return !!candidate.phone;
  }
  async findPublicByLocation(userId: string): Promise<CandidatePublic[]> {
    const offers = await this.offerService.findByUser(userId);
    if (!offers || offers[0]?.workLocation === undefined)
      throw new NotFoundException("Offers not found");
    const address = offers[0].workLocation;
    if (!address) throw new NotFoundException("Address not found");
    const candidates: CandidatePublic[] = [];
    const limit = 10;
    for (const candidate of await this.findAll({ relations: ["address"] })) {
      if (!candidate.address) continue;
      if (candidates.length >= limit) break;
      const distance = await this.addressService.calculateDistance(address, candidate.address!);
      if (distance < 100) {
        candidates.push(this.candidateMapper.toCandidatePublic(candidate));
      }
    }
    return candidates;
  }

  async updateCandidate(userId: string, dto: UpdateCandidateDto): Promise<Candidate> {
    const { email, birthDate, phone } = dto;
    // get user
    const user = await this.userService.findById(userId);
    if (!user) throw new NotFoundException("User not found");
    // check if email is changed
    if (email && email !== user.email) {
      await this.userService.requestEmailChange(userId, email);
    }

    // update candidate
    const newCandidate = await this.update(userId, { email, birthDate, phone });

    return newCandidate;
  }
}
