import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UpdateOfferDto } from "@offers/dtos/update-offer.dto";
import { BaseService } from "_common/base/base.service";
import { AddressService } from "addresses/address.service";
import { OfferCreatedNotification } from "notifications/notifications/offer-created.notification";
import { NotificationService } from "notifications/notifications.service";
import { RecruiterService } from "recruiters/recruiter.service";
import { Repository } from "typeorm";
import { UsersService } from "users/user.service";
import { CreateOfferDto } from "../dtos/create-offer.dto";
import { OfferPublic } from "../dtos/offer-public-response.dto";
import { Offer } from "../offer.entity";
import { OfferMapper } from "./offer.mapper";

@Injectable()
export class OffersService extends BaseService<Offer> {
  constructor(
    @InjectRepository(Offer) readonly offersRepository: Repository<Offer>,
    private addressService: AddressService,
    private recruiterService: RecruiterService,
    private readonly offerMapper: OfferMapper,
    private notificationService: NotificationService,
    private usersService: UsersService,
  ) {
    super(offersRepository);
  }

  async findOfferWithRecruiter(offerId: string): Promise<Offer> {
    const offer = await this.offersRepository.findOne({
      where: { id: offerId },
      relations: ["companyAddress", "recruiter", "recruiter.user", "workLocation"],
    });

    if (!offer) {
      throw new NotFoundException(`Offer with ID ${offerId} not found`);
    }

    return offer;
  }

  async findAllPublicOffers(): Promise<OfferPublic[]> {
    const offers = await this.findAll({
      relations: ["companyAddress", "recruiter", "workLocation"],
    });
    return offers.map((offer) => this.offerMapper.toOfferPublicDto(offer));
  }

  async findPublicOffer(identifier: string): Promise<OfferPublic> {
    const offer = await this.findOfferWithRecruiter(identifier);
    return this.offerMapper.toOfferPublicDto(offer);
  }

  async findOffer(identifier: string, userId: string): Promise<Offer> {
    const offer = await this.findOfferWithRecruiter(identifier);
    if (offer.recruiter.user.id !== userId) {
      throw new ForbiddenException(`You are not allowed to access this offer`);
    }

    return this.offerMapper.toOfferPrivateDto(offer);
  }

  async findByUser(userId: string): Promise<OfferPublic[]> {
    const offers = await this.offersRepository.find({
      where: {
        recruiter: {
          user: {
            id: userId,
          },
        },
      },
      relations: ["companyAddress", "recruiter", "recruiter.user", "workLocation"],
      order: {
        createdAt: "DESC",
      },
    });

    return offers.map((offer) => this.offerMapper.toOfferPublicDto(offer));
  }

  async createOffer(userId: string, dto: CreateOfferDto): Promise<string> {
    const recruiter = await this.getRecruiterOrFail(userId);

    const [companyAddress, workLocation] = await Promise.all([
      this.addressService.createFromAddressString(dto.companyAddress),
      this.addressService.createFromAddressString(dto.workLocation),
    ]);

    const offer = this.offerMapper.toEntity(dto, workLocation, companyAddress, recruiter);

    const savedOffer = await this.offersRepository.save(offer);

    // send notifications to all candidates interested in this offer
    const users = await this.usersService.findAll({
      relations: ["candidate", "recruiter", "candidate.address"],
    });

    for (const user of users) {
      if (
        user.candidate?.sectors &&
        savedOffer.sectors &&
        user.candidate.sectors.some((sector) => savedOffer.sectors!.includes(sector))
      ) {
        // we need to check if the candidate is interested in this offer
        const distance = await this.addressService.calculateDistance(
          user.candidate.address!,
          savedOffer.workLocation!,
        );
        if (distance <= user.candidate.distanceKm!) {
          const notification = new OfferCreatedNotification(
            savedOffer.id,
            savedOffer.title,
            savedOffer.workLocation.city,
          );
          await user.notify(this.notificationService, notification);
        }
      }
    }

    return savedOffer.id;
  }

  async updateOffer(userId: string, offerId: string, dto: UpdateOfferDto): Promise<string> {
    const offer = await this.offersRepository.findOne({
      where: { id: offerId },
      relations: ["workLocation", "companyAddress", "recruiter", "recruiter.user"],
    });
    if (!offer) throw new NotFoundException(`Offer with id ${offerId} not found`);

    // Vérifier que l'utilisateur est bien le propriétaire
    if (offer.recruiter.user.id !== userId) {
      throw new ForbiddenException(`You are not allowed to update this offer`);
    }

    const [workLocation, companyAddress] = await Promise.all([
      dto.workLocation
        ? this.addressService.createFromAddressString(dto.workLocation)
        : offer.workLocation,
      dto.companyAddress
        ? this.addressService.createFromAddressString(dto.companyAddress)
        : offer.companyAddress,
    ]);

    // Mapper spécifique pour update
    const updatedFields = this.offerMapper.toEntity(
      dto,
      workLocation,
      companyAddress,
      offer.recruiter,
    );

    Object.assign(offer, updatedFields);

    const savedOffer = await this.offersRepository.save(offer);
    return savedOffer.id;
  }

  private async getRecruiterOrFail(userId: string) {
    const recruiter = await this.recruiterService.findByUserId(userId);

    if (!recruiter) {
      throw new NotFoundException(
        "Recruiter not found. Please complete your recruiter profile before creating an offer.",
      );
    }
    return recruiter;
  }

  async findLastOffer(userId: string): Promise<Offer | null> {
    const offer = await this.offersRepository.findOne({
      where: {
        recruiter: {
          user: { id: userId },
        },
      },
    });
    return offer;
  }
}
