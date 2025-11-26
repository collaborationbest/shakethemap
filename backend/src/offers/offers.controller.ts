import { extname } from "node:path";
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Request,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { Action } from "_common/casl/ability.factory";
import { CheckOwnership } from "_common/decorators/check-ownership.decorator";
import { CheckPolicies } from "_common/decorators/check-policies.decorator";
import { Public } from "_common/decorators/public.decorator";
import { PoliciesGuard } from "_common/guards/policies.guard";
import { AuthenticatedRequest } from "auth/dtos/authenticated-request.dto";
import { Response } from "express";
import { diskStorage } from "multer";
import { v4 as uuidv4 } from "uuid";
import { ZodError } from "zod";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { type CreateOfferDto, createOfferSchema } from "./dtos/create-offer.dto";
import {
  OfferPublicResponseDto,
  OffersListPublicResponseDto,
} from "./dtos/offer-public-response.dto";
import { OfferResponseDto } from "./dtos/offer-response.dto";
import { UpdateOfferDto } from "./dtos/update-offer.dto";
import { Offer } from "./offer.entity";
import { OffersService } from "./services/offers.service";

const LOGO_UPLOAD_CONFIG: any = {
  storage: diskStorage({
    destination: "./uploads/logos",
    filename: (_req: any, file: Express.Multer.File, cb: any) => {
      const uniqueName = `${uuidv4()}${extname(file.originalname)}`;
      cb(null, uniqueName);
    },
  }),
  fileFilter: (_req: any, file: Express.Multer.File, cb: any) => {
    if (!file.mimetype.startsWith("image/")) {
      cb(new BadRequestException("Only image files are allowed"), false);
      return;
    }
    cb(null, true);
  },
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
};

@Controller("offers")
@UseGuards(JwtAuthGuard, PoliciesGuard) // Apply JWT + CASL guards to all routes
export class OffersController {
  constructor(private readonly offersService: OffersService) {}

  @Post("upload-logo")
  @CheckPolicies((ability) => ability.can(Action.Create, Offer))
  @UseInterceptors(FileInterceptor("logo", LOGO_UPLOAD_CONFIG))
  async uploadLogo(
    @UploadedFile() file: Express.Multer.File,
    @Res({ passthrough: true }) res: Response,
  ) {
    const correlationId = res.getHeader("x-correlation-id") as string;
    console.log(`[${correlationId}] POST /offers/upload-logo`);

    if (!file) {
      throw new BadRequestException("No file uploaded");
    }

    const logoUrl = `/uploads/logos/${file.filename}`;

    return {
      data: { logoUrl },
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  @Post()
  @CheckPolicies((ability) => ability.can(Action.Create, Offer))
  async createOffer(
    @Body() dto: CreateOfferDto,
    @Request() req: AuthenticatedRequest,
    @Res({ passthrough: true }) _res: Response,
  ) {
    try {
      const parseDto = createOfferSchema.parse(dto);
      dto = parseDto;
    } catch (error) {
      throw new BadRequestException(error as ZodError);
    }

    const offerId = await this.offersService.createOffer(req.user.id, dto);

    return {
      data: { id: offerId },
      meta: {
        version: "v1",
      },
    };
  }

  @Patch(":id")
  @CheckPolicies((ability) => ability.can(Action.Update, Offer))
  @CheckOwnership(Offer)
  async updateOffer(
    @Param("id") id: string,
    @Body() dto: UpdateOfferDto,
    @Request() req: AuthenticatedRequest,
  ) {
    const offerId = await this.offersService.updateOffer(req.user.id, id, dto);
    return {
      data: { id: offerId },
      meta: {
        version: "v1",
      },
    };
  }

  @Get("")
  @CheckPolicies((ability) => ability.can(Action.Read, Offer))
  async findMyOffers(@Request() req: AuthenticatedRequest): Promise<OffersListPublicResponseDto> {
    const offers = await this.offersService.findByUser(req.user.id);

    return {
      data: offers,
      meta: {
        version: "v1",
      },
    };
  }

  @Get("last")
  async findLastOffer(@Request() req: AuthenticatedRequest): Promise<OfferResponseDto> {
    const offer = await this.offersService.findLastOffer(req.user.id);
    return {
      data: offer,
    };
  }

  @Get("public")
  @Public() // Route publique - pas besoin d'authentification
  async findAll(@Res({ passthrough: true }) _res: Response): Promise<OffersListPublicResponseDto> {
    const offers = await this.offersService.findAllPublicOffers();

    return {
      data: offers,
      meta: {
        version: "v1",
      },
    };
  }

  @Get(":id")
  @CheckPolicies((ability) => ability.can(Action.Read, Offer))
  @CheckOwnership(Offer)
  async findOffer(
    @Param("id") id: string,
    @Request() req: AuthenticatedRequest,
  ): Promise<OfferResponseDto> {
    const offerDetails = await this.offersService.findOffer(id, req.user.id);
    return {
      data: offerDetails,
    };
  }

  @Get("public/:id")
  @Public() // Route publique - pas besoin d'authentification
  async findPublicOffer(
    @Param("id") id: string,
    @Res({ passthrough: true }) _res: Response,
  ): Promise<OfferPublicResponseDto> {
    const offer = await this.offersService.findPublicOffer(id);

    return {
      data: offer,
      meta: {
        version: "v1",
      },
    };
  }
}
