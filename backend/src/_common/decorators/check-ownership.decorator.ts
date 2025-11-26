// check-ownership.decorator.ts
import { applyDecorators, SetMetadata, UseGuards } from "@nestjs/common";
import { OwnershipGuard } from "../guards/ownership.guard";

export const OWNERSHIP_KEY = "ownership_entity";
export const CheckOwnership = (entity: any) =>
  applyDecorators(SetMetadata(OWNERSHIP_KEY, entity), UseGuards(OwnershipGuard));
