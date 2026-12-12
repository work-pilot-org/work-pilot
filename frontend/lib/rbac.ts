import { useAuthStore } from "@/store/authStore";

export const canManageOrganization = (roles?: string[]) => {
  const userRoles = roles || useAuthStore.getState().user?.roles || [];
  return userRoles.includes("ORG_ADMIN");
};

export const hasRole = (allowedRoles: string[]) => {
  const userRoles = useAuthStore.getState().user?.roles || [];
  return allowedRoles.some(r => userRoles.includes(r));
};
