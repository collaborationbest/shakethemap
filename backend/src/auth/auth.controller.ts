// auth.controller.ts
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Put,
  Query,
  Request,
  Res,
  UnauthorizedException,
  UseGuards,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as cookie from "cookie";
import { Response } from "express";
import { AuthService } from "./auth.service";
import {
  ForgotPasswordResponseDto,
  LoginResponseDto,
  LogoutResponseDto,
  RefreshResponseDto,
  ResetPasswordResponseDto,
  UserPublicResponseDto,
} from "./dtos/auth-response.dto";
import { AuthenticatedRequest } from "./dtos/authenticated-request.dto";
import { ForgotPasswordDto } from "./dtos/forgot-password.dto";
import { RefreshTokenDto } from "./dtos/refresh-token.dto";
import { RegisterDTO } from "./dtos/register.dto";
import { RegisterProDTO } from "./dtos/register-pro.dto";
import { ResetPasswordDto } from "./dtos/reset-password.dto";
import { UpdateRecruiterPasswordDto } from "./dtos/update-recruiter-password.dto";
import { JwtAuthGuard } from "./guards/jwt-auth.guard";
import { LocalAuthGuard } from "./guards/local-auth.guard";

@Controller("auth")
export class AuthController {
  constructor(
    private configService: ConfigService,
    private authService: AuthService,
  ) {}

  @Get("me")
  @UseGuards(JwtAuthGuard) // ou JwtGuard
  async getMe(
    @Request() req: AuthenticatedRequest,
    @Res({ passthrough: true }) res: Response,
  ): Promise<UserPublicResponseDto> {
    return {
      data: {
        ...req.user,
      },
      meta: {
        correlationId: res.getHeader("x-correlation-id") as string,
        version: "v1",
      },
    };
  }

  @Post("login")
  @UseGuards(LocalAuthGuard)
  async login(
    @Request() req: AuthenticatedRequest,
    @Res({ passthrough: true }) res: Response,
  ): Promise<LoginResponseDto> {
    const { user, access_token, refresh_token, expires_in } = await this.authService.login(
      req.user,
    );

    const isProduction = this.configService.get("NODE_ENV") === "production";

    console.log("🔍 [AuthController] login isProduction:", isProduction);

    const accessCookie = cookie.serialize("access_token", access_token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "strict" : "lax",
      path: "/",
      maxAge: 3 * 60 * 60, // en secondes
    });

    const refreshCookie = cookie.serialize("refresh_token", refresh_token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "strict" : "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // en secondes
    });

    console.log("🍪 [login] Setting cookies:", {
      accessCookie: `${accessCookie.substring(0, 100)}...`,
      refreshCookie: `${refreshCookie.substring(0, 100)}...`,
    });

    res.setHeader("Set-Cookie", [accessCookie, refreshCookie]);

    const data = {
      access_token,
      token_type: "bearer",
      expires_in,
      user,
    };

    return {
      data,
      meta: {
        correlationId: res.getHeader("x-correlation-id") as string,
        version: "v1",
      },
    };
  }

  @Post("refresh")
  @UseGuards(JwtAuthGuard)
  async refresh(
    @Body() refreshTokenDto: RefreshTokenDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<RefreshResponseDto> {
    const data = await this.authService.refreshToken(refreshTokenDto.refresh_token);
    return {
      data,
      meta: {
        correlationId: res.getHeader("x-correlation-id") as string,
        version: "v1",
      },
    };
  }

  @Post("register")
  async registerWithEmail(
    @Body() body: RegisterDTO,
    @Res({ passthrough: true }) res: Response,
  ): Promise<LoginResponseDto> {
    const correlationId = res.getHeader("x-correlation-id") as string;

    const { firstName, lastName, email, password } = body;

    if (!email || !password) {
      throw new UnauthorizedException("Email and password are required");
    }

    try {
      const result = await this.authService.register(
        {
          email,
          password,
          firstName,
          lastName,
        },
        res,
      );

      const isProduction = this.configService.get("NODE_ENV") === "production";

      console.log("🔍 [AuthController] register isProduction:", isProduction);

      const accessCookie = cookie.serialize("access_token", result.access_token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "strict" : "lax",
        path: "/",
        maxAge: 3 * 60 * 60, // en secondes
      });

      const refreshCookie = cookie.serialize("refresh_token", result.refresh_token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "strict" : "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60, // en secondes
      });

      console.log("🍪 [register] Setting cookies:", {
        accessCookie: `${accessCookie.substring(0, 100)}...`,
        refreshCookie: `${refreshCookie.substring(0, 100)}...`,
      });

      res.setHeader("Set-Cookie", [accessCookie, refreshCookie]);

      const data = {
        access_token: result.access_token,
        token_type: "bearer",
        expires_in: result.expires_in,
        user: result.user,
      };

      return {
        data,
        meta: {
          correlationId,
          version: "v1",
        },
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.log(`[${correlationId}] Registration error:`, errorMessage);
      throw error;
    }
  }

  @Post("register-pro")
  async registerProWithEmail(
    @Body() body: RegisterProDTO,
    @Res({ passthrough: true }) res: Response,
  ): Promise<LoginResponseDto> {
    const correlationId = res.getHeader("x-correlation-id") as string;

    const { companyName, email, password, acceptTerms } = body;

    if (!email || !password) {
      throw new UnauthorizedException("Email and password are required");
    }

    try {
      const result = await this.authService.registerPro({
        companyName,
        email,
        password,
        acceptTerms,
      });

      const isProduction = this.configService.get("NODE_ENV") === "production";

      console.log("🔍 [AuthController] registerPro isProduction:", isProduction);

      const accessCookie = cookie.serialize("access_token", result.access_token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "strict" : "lax",
        path: "/",
        maxAge: 3 * 60 * 60, // en secondes
      });

      const refreshCookie = cookie.serialize("refresh_token", result.refresh_token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "strict" : "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60, // en secondes
      });

      console.log("🍪 [registerPro] Setting cookies:", {
        accessCookie: `${accessCookie.substring(0, 100)}...`,
        refreshCookie: `${refreshCookie.substring(0, 100)}...`,
      });

      res.setHeader("Set-Cookie", [accessCookie, refreshCookie]);

      const data = {
        access_token: result.access_token,
        token_type: "bearer",
        expires_in: result.expires_in,
        user: result.user,
      };

      return {
        data,
        meta: {
          correlationId,
          version: "v1",
        },
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.log(`[${correlationId}] Registration error:`, errorMessage);
      throw error;
    }
  }

  @Get("callback/google")
  async handleGoogleCallback(@Query() query: any, @Res() res: Response): Promise<void> {
    const { accessToken, refreshToken, firstConnection } = await this.authService.loginWithGoogle(
      query.code,
    );

    const isProduction = this.configService.get("NODE_ENV") === "production";

    // 👉 Option 1 : set cookie + redirect
    res.cookie("access_token", accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
    });

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
    });

    // Redirect based on user status
    const frontendUrl = this.configService.get("FRONTEND_URL");

    if (firstConnection) {
      // New users need to complete their profile
      return res.redirect(`${frontendUrl}/complete-profile`);
    } else {
      // Existing users go to dashboard
      return res.redirect(`${frontendUrl}/dashboard`);
    }
  }

  @Post("logout")
  @HttpCode(200)
  logout(@Res({ passthrough: true }) res: Response): LogoutResponseDto {
    const correlationId = res.getHeader("x-correlation-id") as string;

    const isProduction = this.configService.get("NODE_ENV") === "production";

    res.clearCookie("access_token", {
      httpOnly: true,
      secure: isProduction,
      sameSite: "strict",
      path: "/",
    });
    res.clearCookie("refresh_token", {
      httpOnly: true,
      secure: isProduction,
      sameSite: "strict",
      path: "/",
    });

    return {
      data: { message: "Déconnecté" },
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  @Post("forgot-password")
  async forgotPassword(
    @Body() forgotPasswordDto: ForgotPasswordDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<ForgotPasswordResponseDto> {
    const correlationId = res.getHeader("x-correlation-id") as string;

    const result = await this.authService.forgotPassword(forgotPasswordDto.email);

    return {
      data: result,
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  @Post("reset-password")
  async resetPassword(
    @Body() resetPasswordDto: ResetPasswordDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<ResetPasswordResponseDto> {
    const correlationId = res.getHeader("x-correlation-id") as string;

    const { token, newPassword } = resetPasswordDto;
    const result = await this.authService.resetPassword(token, newPassword);

    return {
      data: result,
      meta: {
        correlationId,
        version: "v1",
      },
    };
  }

  @Put("update-password")
  @UseGuards(JwtAuthGuard)
  async updatePassword(
    @Body() updateRecruiterPasswordDto: UpdateRecruiterPasswordDto,
    @Res({ passthrough: true }) res: Response,
    @Request() req: AuthenticatedRequest,
  ): Promise<ResetPasswordResponseDto> {
    const { currentPassword, newPassword } = updateRecruiterPasswordDto;
    const result = await this.authService.updatePassword(req.user.id, currentPassword, newPassword);

    return {
      data: result,
      meta: {
        correlationId: res.getHeader("x-correlation-id") as string,
        version: "v1",
      },
    };
  }
}
