import { environment } from '../../../Environments/environments';

export const API_BASE_URL = environment.apiUrl.replace(/\/+$/, '');

const resourceEndpoints = (resource: string) => ({
  base: `${API_BASE_URL}/${resource}`,
  create: `${API_BASE_URL}/${resource}/create`,
  get: (id: string) => `${API_BASE_URL}/${resource}/get/${encodeURIComponent(id)}`,
  getAll: `${API_BASE_URL}/${resource}/getall`,
  update: (id: string) => `${API_BASE_URL}/${resource}/update/${encodeURIComponent(id)}`,
  status: (id: string) => `${API_BASE_URL}/${resource}/status/${encodeURIComponent(id)}`,
  delete: (id: string) => `${API_BASE_URL}/${resource}/delete/${encodeURIComponent(id)}`,
  restore: (id: string) => `${API_BASE_URL}/${resource}/restore/${encodeURIComponent(id)}`,
});

export const API_ENDPOINTS = {
  onboarding: {
    status: `${API_BASE_URL}/onboarding/status`,
    initialSetup: `${API_BASE_URL}/onboarding/initial-setup`,
  },
  plans: {
    getAll: `${API_BASE_URL}/plans/getall`,
    subscriptionPlans: `${API_BASE_URL}/plans/subscriptionplans`,
  },
  billing: {
    subscribe: `${API_BASE_URL}/billing/subscribe`,
    verify: `${API_BASE_URL}/billing/verify`,
  },
  subscriptionUsage: {
    me: `${API_BASE_URL}/subscriptionusage/me`,
    summary: `${API_BASE_URL}/subscriptionusage/summary`,
    workspace: (workspaceId: string) =>
      `${API_BASE_URL}/subscriptionusage/workspace/${encodeURIComponent(workspaceId)}`,
  },
  subscriptionEntitlement: {
    me: `${API_BASE_URL}/subscriptionentitlement/me`,
    workspace: (workspaceId: string) =>
      `${API_BASE_URL}/subscriptionentitlement/workspace/${encodeURIComponent(workspaceId)}`,
  },
  userSubscription: {
    current: `${API_BASE_URL}/usersubscription/current`,
  },
  auth: {
    login: `${API_BASE_URL}/auth/login`,
    register: `${API_BASE_URL}/auth/register`,
    refreshToken: `${API_BASE_URL}/auth/refreshtoken`,
    verifyEmail: `${API_BASE_URL}/auth/verifyemail`,
    forgotPassword: `${API_BASE_URL}/auth/forgotpassword`,
    resetPassword: `${API_BASE_URL}/auth/resetpassword`,
    changePassword: `${API_BASE_URL}/auth/changepassword`,
    logout: `${API_BASE_URL}/auth/logout`,
    logoutAll: `${API_BASE_URL}/auth/logoutall`,
    userLogout: `${API_BASE_URL}/user/logout`,
    userLogoutAll: `${API_BASE_URL}/user/logoutall`,
    sessions: `${API_BASE_URL}/auth/sessions`,
  },
  stickyNotes: {
    ...resourceEndpoints('stickynotes'),
    overdue: `${API_BASE_URL}/stickynotes/overdue`,
    bringToday: `${API_BASE_URL}/stickynotes/overdue/bringtoday`,
  },
  stickyNoteColumns: resourceEndpoints('stickynotescolumns'),
  stickyNoteChecklists: resourceEndpoints('stickynoteschecklist'),
  stickyNoteChecklistItems: resourceEndpoints('stickynoteschecklistitems'),
  stickyNoteFavorites: resourceEndpoints('stickynotefavorites'),
  permissions: {
    ...resourceEndpoints('permissions'),
    grouped: `${API_BASE_URL}/permissions/grouped`,
    code: (code: string) => `${API_BASE_URL}/permissions/get/code/${encodeURIComponent(code)}`,
    status: (id: string) => `${API_BASE_URL}/permissions/update/${encodeURIComponent(id)}/status`,
  },
  roles: {
    ...resourceEndpoints('roles'),
    code: (code: string) => `${API_BASE_URL}/roles/get/code/${encodeURIComponent(code)}`,
    status: (id: string) => `${API_BASE_URL}/roles/update/${encodeURIComponent(id)}/status`,
    rolePermissions: (id: string) => `${API_BASE_URL}/roles/${encodeURIComponent(id)}/permissions`,
  },
  workspaces: {
    ...resourceEndpoints('workspaces'),
    my: `${API_BASE_URL}/workspaces/my`,
    dropdown: `${API_BASE_URL}/workspaces/dropdown`,
  },
  workspaceFolders: {
    ...resourceEndpoints('workspacefolders'),
    my: `${API_BASE_URL}/workspacefolders/my`,
  },
  workspaceMembers: {
    ...resourceEndpoints('workspacemembers'),
    role: (id: string) => `${API_BASE_URL}/workspacemembers/role/${encodeURIComponent(id)}`,
  },
  workspaceInvitations: {
    ...resourceEndpoints('workspacememberinvitations'),
    cancel: (id: string) =>
      `${API_BASE_URL}/workspacememberinvitations/cancel/${encodeURIComponent(id)}`,
    validateToken: `${API_BASE_URL}/workspacememberinvitations/validatetoken`,
    accept: `${API_BASE_URL}/workspacememberinvitations/accept`,
  },
  userPreferences: {
    ...resourceEndpoints('userpreference'),
    my: `${API_BASE_URL}/userpreference/my`,
    byKey: (key: string) => `${API_BASE_URL}/userpreference/my/${encodeURIComponent(key)}`,
    update: `${API_BASE_URL}/userpreference/update`,
    reset: `${API_BASE_URL}/userpreference/reset`,
    resetAll: `${API_BASE_URL}/userpreference/resetall`,
  },
  userProfile: {
    me: `${API_BASE_URL}/userprofile/me`,
    create: `${API_BASE_URL}/userprofile/create`,
    update: `${API_BASE_URL}/userprofile/update`,
    image: `${API_BASE_URL}/userprofile/image`,
    uploadRequest: `${API_BASE_URL}/userprofile/image/upload-request`,
  },
  media: {
    complete: (id: string) => `${API_BASE_URL}/media/${encodeURIComponent(id)}/complete`,
  },
  referenceData: {
    countries: `${API_BASE_URL}/countries/getall`,
    timezones: `${API_BASE_URL}/timezones/getall`,
    languages: `${API_BASE_URL}/languages/getall`,
    currencies: `${API_BASE_URL}/currencies/getall`,
  },
} as const;

export const PUBLIC_AUTH_ENDPOINTS = [
  API_ENDPOINTS.workspaceInvitations.validateToken,
  API_ENDPOINTS.auth.login,
  API_ENDPOINTS.auth.register,
  API_ENDPOINTS.auth.refreshToken,
  API_ENDPOINTS.auth.forgotPassword,
  API_ENDPOINTS.auth.resetPassword,
  API_ENDPOINTS.auth.verifyEmail,
] as const;
