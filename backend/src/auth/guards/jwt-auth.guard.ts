// guards/local-auth.guard.ts
import { type ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { AuthGuard } from "@nestjs/passport";
import { IS_PUBLIC_KEY } from "_common/decorators/public.decorator";

@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {
  constructor(private reflector: Reflector) {
    super();
  }

  override canActivate(context: ExecutionContext) {
    // Check if route is marked as public
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true; // Skip JWT authentication for public routes
    }

    return super.canActivate(context);
  }

  // Optionnel : personnaliser la gestion des erreurs
  override handleRequest(err: any, user: any, _info: any, context: any) {
    //console.log('=== JWT GUARD HANDLE REQUEST ===');
    //console.log('Error:', err);
    //console.log('User:', JSON.stringify(user, null, 2));
    //console.log('Info:', JSON.stringify(info, null, 2));
    //console.log('Context type:', context?.getType());

    const request = context?.switchToHttp()?.getRequest();
    if (request) {
      //console.log('Request headers:', JSON.stringify(request.headers, null, 2));
      //console.log('Request cookies:', JSON.stringify(request.cookies, null, 2));
    }

    // Si une erreur est lancée dans JwtAuthGuard.validate()
    if (err) {
      //console.log('JWT Guard - Error occurred:', err.message);
      throw err;
    }

    // Si validate() retourne null/undefined
    if (!user) {
      //console.log('JWT Guard - No user found, throwing UnauthorizedException');
      throw new UnauthorizedException("Invalid credentials");
    }

    //console.log('JWT Guard - User validated successfully');
    //console.log('=== END JWT GUARD ===');
    // Retourner l'utilisateur (sera attaché à req.user)
    return user;
  }
}
