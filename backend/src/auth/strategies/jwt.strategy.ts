// jwt.strategy.ts
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { UsersService } from "@users/user.service"; // adapte le chemin si besoin
import { JwtPayloadDto } from "auth/dtos/jwt-payload.dto";
import { ExtractJwt, Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    private readonly userService: UsersService,
  ) {
    const jwtSecret = config.get<string>("JWT_ACCESS_SECRET");
    if (!jwtSecret) {
      throw new Error("JWT_ACCESS_SECRET is not defined in configuration");
    }
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),
        (req) => req?.cookies?.access_token,
      ]),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  async validate(payload: { id?: string; sub?: string; role?: string }): Promise<JwtPayloadDto> {
    // Support both 'id' and 'sub' for backwards compatibility
    const userId = payload.id || payload.sub;

    console.log("🔐 [JwtStrategy] validate payload:", payload);
    console.log("🔐 [JwtStrategy] userId extracted:", userId);

    if (!userId) {
      throw new UnauthorizedException("Invalid token payload: missing user ID");
    }

    // Récupérer l'utilisateur depuis la base de données pour avoir le rôle
    const user = await this.userService.findById(userId);
    if (!user) {
      throw new UnauthorizedException("User not valid anymore");
    }

    console.log("🔐 [JwtStrategy] user found:", { id: user.id, role: user.role });

    const result: JwtPayloadDto = {
      id: user.id,
      role: user.role,
    };
    return result;
  }
}
