import {
  RegisterRequest,
  RegisterResponse,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  PreAuthResponse,
  MFASetupResponse,
  MFALoginRequest,
  MFAEnableRequest,
  MFADisableRequest,
  LoginCredentials,
  LoginResponse,
  ApiError
} from "@/types/auth";
import { api } from "@/lib/axios";


// In a microservices architecture, we proxy requests through Next.js
// so that HttpOnly cookies are correctly scoped to the tenant's subdomain.
const AUTH_SERVICE_URL = "/api";

type SessionResponse = {
  user_id: string;
  email: string;
  company_name: string;
  schema_name: string;
  domain: string;
  is_mfa_enabled: boolean;
  roles: string[];
  access_token: string;
  sso_token?: string;
};

function session(result: SessionResponse): LoginResponse {
  return {
    user: {
      id: result.user_id,
      email: result.email,
      name: result.company_name,
      schemaName: result.schema_name,
      domain: result.domain,
      isMfaEnabled: result.is_mfa_enabled,
      roles: result.roles || [],
    },
    token: result.access_token,
    ssoToken: result.sso_token,
  };
}

async function postAuth<T>(path: string, data: unknown, fallback: string, emptyResponse?: T): Promise<T> {
  const response = await fetch(`${AUTH_SERVICE_URL}/auth/${path}`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json().catch(() => undefined);
  if (!response.ok) {
    if (response.status >= 500) throw new Error("The sign-in service is unavailable. Please try again shortly.");
    const detail: ApiError["detail"] | undefined = result?.detail;
    const message = Array.isArray(detail)
      ? detail.map(item => item.msg?.replace(/^Value error, /, "")).filter(Boolean).join(" ")
      : detail;
    throw new Error(typeof message === "string" && message ? message : fallback);
  }
  if (result === null || response.status === 204) {
    if (emptyResponse !== undefined) return emptyResponse;
    throw new Error(fallback);
  }
  if (result === undefined) throw new Error(fallback);
  return result;
}

export const authRepository = {
  register(data: RegisterRequest) {
    return postAuth<RegisterResponse>("register", data, "Could not create the workspace. Check your details.");
  },

  async login(data: LoginCredentials): Promise<LoginResponse | PreAuthResponse> {
    const result = await postAuth<SessionResponse | PreAuthResponse>("login", data, "Check your email and password.");
    return "mfa_required" in result ? result : session(result);
  },

  async loginMfa(data: MFALoginRequest): Promise<LoginResponse> {
    return session(await postAuth<SessionResponse>("login/mfa", data, "Invalid verification code."));
  },

  async exchangeSsoToken(ssoToken: string): Promise<void> {
    const response = await fetch(`${AUTH_SERVICE_URL}/auth/sso-exchange`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ sso_token: ssoToken }),
    });

    if (!response.ok) {
      throw new Error("SSO exchange failed");
    }
  },

  async refreshToken(): Promise<LoginResponse> {
    return session(await postAuth<SessionResponse>("refresh", undefined, "Failed to refresh token"));
  },

  async logout(): Promise<void> {
    await fetch(`${AUTH_SERVICE_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
  },


  async forgotPassword(data: ForgotPasswordRequest): Promise<ForgotPasswordResponse> {
    return postAuth<ForgotPasswordResponse>("forgot-password", data, "Could not request a reset link.", {
      message: "If an account exists for this email, you will receive a reset link shortly.",
    });
  },

  async resetPassword(data: ResetPasswordRequest): Promise<ResetPasswordResponse> {
    return postAuth<ResetPasswordResponse>("reset-password", data, "Could not reset your password.", {
      message: "Your password has been updated.",
    });
  },

  async setupMfa(): Promise<MFASetupResponse> {
    const response = await api.post<MFASetupResponse>("/auth/mfa/setup");
    return response.data;
  },

  async enableMfa(data: MFAEnableRequest): Promise<void> {
    await api.post("/auth/mfa/enable", data);
  },

  async disableMfa(data: MFADisableRequest): Promise<void> {
    await api.post("/auth/mfa/disable", data);
  }
};
