// ownership.guard.ts
import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { OffersService } from "@offers/services/offers.service";
import { UsersService } from "@users/user.service";
import { OWNERSHIP_KEY } from "../decorators/check-ownership.decorator";

@Injectable()
export class OwnershipGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private offersService: OffersService,
    _usersService: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const entityClass = this.reflector.get(OWNERSHIP_KEY, context.getHandler());
    if (!entityClass) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const id = request.params.id;

    let _entity: any;
    switch (entityClass.name) {
      case "Offer":
        await this.checkOfferOwnership(id, user.id);
        break;

      case "User":
        if (id !== user.id)
          throw new ForbiddenException("Vous ne pouvez modifier que votre compte");
        break;

      default:
        throw new ForbiddenException("Ownership non supporté pour ce type");
    }

    return true;
  }
  private async checkOfferOwnership(id: string, userId: string) {
    const offer = await this.offersService.findOne(id, {
      relations: ["recruiter", "recruiter.user"],
    });

    if (!offer || String(offer.recruiter?.user?.id) !== String(userId)) {
      throw new ForbiddenException("You do not own this offer");
    }
  }
}
