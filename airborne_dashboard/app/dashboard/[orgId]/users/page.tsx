"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { Bot, Plus, Trash2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useAppContext } from "@/providers/app-context";
import {
  UserManagement,
  type AccessLevel,
  type PermissionOption,
  type RoleOption,
  type User,
} from "@/components/user-management";
import { definePagePermissions, permission } from "@/lib/page-permissions";
import { usePagePermissions } from "@/hooks/use-page-permissions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toastSuccess } from "@/hooks/use-toast";

type OrgUsers = { users: User[] };
type RoleListResponse = { roles: RoleOption[] };
type PermissionListResponse = { permissions: PermissionOption[] };

interface ServiceAccount {
  client_id: string;
  name: string;
  email: string;
  description: string;
  created_by: string;
  created_at: string;
  // Organisation role; null if the membership was removed outside the service accounts API.
  role: string | null;
  // Roles granted on individual applications (from the application Users page).
  applications: { application: string; role: string }[];
}

type ServiceAccountListResponse = { data: ServiceAccount[] };

// Service accounts act as `<name>.<org>@<domain>`; the server reserves this domain.
const SERVICE_ACCOUNT_EMAIL_DOMAIN = "service-account.airborne.juspay.in";
const SERVICE_ACCOUNT_NAME_PATTERN = /^[a-z0-9_-]{1,50}$/;
const DEFAULT_ROLES = ["admin", "write", "read"];

const isServiceAccountEmail = (value: string) =>
  value.trim().toLowerCase().endsWith(`@${SERVICE_ACCOUNT_EMAIL_DOMAIN}`);

const PAGE_AUTHZ = definePagePermissions({
  read_users: permission("organisation_user", "read", "org"),
  create_user: permission("organisation_user", "create", "org"),
  update_user: permission("organisation_user", "update", "org"),
  delete_user: permission("organisation_user", "delete", "org"),
  transfer_ownership: permission("organisation_user", "transfer", "org"),
  read_roles: permission("organisation_role", "read", "org"),
  create_roles: permission("organisation_role", "create", "org"),
  read_service_accounts: permission("service_account", "read", "org"),
  create_service_account: permission("service_account", "create", "org"),
  update_service_account: permission("service_account", "update", "org"),
  delete_service_account: permission("service_account", "delete", "org"),
});

function ServiceAccountsSection({
  canCreate,
  canUpdate,
  canDelete,
  roles,
}: {
  canCreate: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  roles: RoleOption[];
}) {
  const { token, org } = useAppContext();
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [accountToDelete, setAccountToDelete] = useState<ServiceAccount | null>(null);
  const [updatingClientId, setUpdatingClientId] = useState<string | null>(null);
  const [clientId, setClientId] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [role, setRole] = useState("read");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data, mutate } = useSWR<ServiceAccountListResponse>(token && org ? ["/service-accounts", org] : null, () =>
    apiFetch<ServiceAccountListResponse>("/service-accounts", {}, { token, org })
  );
  const accounts = data?.data ?? [];

  // Service accounts cannot be owners.
  const roleValues = useMemo(() => {
    const available = roles.map((entry) => entry.role).filter((entry) => entry && entry !== "owner");
    return available.length > 0 ? available : DEFAULT_ROLES;
  }, [roles]);

  useEffect(() => {
    if (!roleValues.includes(role)) {
      setRole(roleValues.includes("read") ? "read" : roleValues[0]);
    }
  }, [roleValues, role]);

  const normalisedName = name.trim().toLowerCase();
  const isNameValid = SERVICE_ACCOUNT_NAME_PATTERN.test(normalisedName);
  const canSubmit = clientId.trim().length > 0 && isNameValid && !isSubmitting;

  const resetRegisterForm = () => {
    setIsRegisterOpen(false);
    setClientId("");
    setName("");
    setDescription("");
    setRole("read");
  };

  const handleRegister = async () => {
    if (!canSubmit) return;
    setIsSubmitting(true);
    try {
      const account = await apiFetch<ServiceAccount>(
        "/service-accounts",
        {
          method: "POST",
          body: { client_id: clientId.trim(), name: normalisedName, description: description.trim(), role },
        },
        { token, org }
      );
      toastSuccess("Service account registered", `${account.name} can now authenticate as ${account.email}`);
      resetRegisterForm();
      mutate();
    } catch {
      // apiFetch shows the error toast
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!accountToDelete) return;
    try {
      await apiFetch(
        `/service-accounts/${encodeURIComponent(accountToDelete.client_id)}`,
        { method: "DELETE" },
        { token, org }
      );
      toastSuccess("Service account deleted", `${accountToDelete.name} no longer has access`);
      setAccountToDelete(null);
      mutate();
    } catch {
      // apiFetch shows the error toast
    }
  };

  const handleRoleChange = async (account: ServiceAccount, newRole: string) => {
    if (newRole === account.role) return;
    setUpdatingClientId(account.client_id);
    try {
      await apiFetch(
        `/service-accounts/${encodeURIComponent(account.client_id)}/role`,
        { method: "POST", body: { role: newRole } },
        { token, org }
      );
      toastSuccess("Role updated", `${account.name} now has the ${newRole} role`);
      mutate();
    } catch {
      // apiFetch shows the error toast
    } finally {
      setUpdatingClientId(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle>Service Accounts</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Machine identities for CI and automation. Each one is an OAuth client in your identity provider that gets
              tokens with the client credentials grant.{" "}
              <Link href="/docs/dashboard/service-accounts/" target="_blank" className="underline underline-offset-4">
                Learn more
              </Link>
            </p>
          </div>
          {canCreate && (
            <Button onClick={() => setIsRegisterOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Register Service Account
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {accounts.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground">No service accounts registered.</div>
        ) : (
          <div className="space-y-2">
            {accounts.map((account) => (
              <div
                key={account.client_id}
                className="flex items-center justify-between gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                    <Bot className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium">{account.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{account.email}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      Client ID: <code className="font-mono">{account.client_id}</code>
                    </p>
                    {account.description && (
                      <p className="mt-0.5 text-xs text-muted-foreground">{account.description}</p>
                    )}
                    {account.applications.length > 0 && (
                      <div className="mt-1 flex flex-wrap items-center gap-1">
                        <span className="text-xs text-muted-foreground">Apps:</span>
                        {account.applications.map((app) => (
                          <Badge key={app.application} variant="outline" className="text-xs">
                            {app.application}: {app.role}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="hidden text-xs text-muted-foreground sm:inline">
                    Registered {new Date(account.created_at).toLocaleDateString()}
                  </span>
                  {canUpdate ? (
                    <Select
                      value={account.role ?? undefined}
                      onValueChange={(newRole) => handleRoleChange(account, newRole)}
                      disabled={updatingClientId === account.client_id}
                    >
                      <SelectTrigger className="h-8 w-32" aria-label={`Organisation role for ${account.name}`}>
                        <SelectValue placeholder="No org role" />
                      </SelectTrigger>
                      <SelectContent>
                        {(account.role && !roleValues.includes(account.role)
                          ? [account.role, ...roleValues]
                          : roleValues
                        ).map((roleValue) => (
                          <SelectItem key={roleValue} value={roleValue}>
                            {roleValue}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Badge variant="outline">{account.role ?? "no org role"}</Badge>
                  )}
                  {canDelete && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive"
                      title="Delete service account"
                      onClick={() => setAccountToDelete(account)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
            <p className="pt-2 text-xs text-muted-foreground">
              The role above applies to the whole organisation. To grant a role on a single application, add the service
              account&apos;s email on that application&apos;s Users page.
            </p>
          </div>
        )}
      </CardContent>

      <Dialog open={isRegisterOpen} onOpenChange={(open) => (open ? setIsRegisterOpen(true) : resetRegisterForm())}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Register Service Account</DialogTitle>
            <DialogDescription>
              Create a confidential OAuth client with the client credentials grant in your identity provider, then enter
              its client ID here. The client secret stays with your identity provider; Airborne never sees it.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="sa-client-id">Client ID</Label>
              <Input
                id="sa-client-id"
                placeholder="Client ID from your identity provider"
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sa-name">Name</Label>
              <Input id="sa-name" placeholder="e.g. ci-deploy" value={name} onChange={(e) => setName(e.target.value)} />
              <p className="text-xs text-muted-foreground">
                {normalisedName && !isNameValid
                  ? "Use 1–50 lowercase letters, numbers, hyphens or underscores."
                  : `Acts as ${normalisedName || "<name>"}.${org ?? "<organisation>"}@${SERVICE_ACCOUNT_EMAIL_DOMAIN}`}
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sa-description">Description (optional)</Label>
              <Input
                id="sa-description"
                placeholder="e.g. Release pipeline"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roleValues.map((roleValue) => (
                    <SelectItem key={roleValue} value={roleValue}>
                      {roleValue}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={resetRegisterForm}>
              Cancel
            </Button>
            <Button onClick={handleRegister} disabled={!canSubmit}>
              {isSubmitting ? "Registering..." : "Register"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={accountToDelete !== null} onOpenChange={(open) => !open && setAccountToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Service Account</DialogTitle>
            <DialogDescription>
              <strong>{accountToDelete?.name}</strong> loses access immediately. The OAuth client in your identity
              provider is not deleted; remove it there too if it is no longer needed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAccountToDelete(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

export default function OrganisationUsersPage() {
  const { token, org, updateOrgs } = useAppContext();
  const permissions = usePagePermissions(PAGE_AUTHZ);
  const canReadRoles = permissions.can("read_roles");
  const canCreateRoles = permissions.can("create_roles");
  const { data, error, mutate } = useSWR<OrgUsers>(token && org ? "/organisations/user/list" : null, (url: string) =>
    apiFetch<any>(url, {}, { token, org })
  );
  const { data: roleData, mutate: mutateRoles } = useSWR<RoleListResponse>(
    token && org && canReadRoles ? "/organisations/user/roles/list" : null,
    (url: string) => apiFetch<RoleListResponse>(url, {}, { token, org })
  );
  const { data: permissionData } = useSWR<PermissionListResponse>(
    token && org && canReadRoles ? "/organisations/user/permissions/list" : null,
    (url: string) => apiFetch<PermissionListResponse>(url, {}, { token, org })
  );

  // Service accounts are org members too, but they are managed in their own section.
  const members = data?.users || [];
  const regularUsers = members.filter((user) => !isServiceAccountEmail(user.username));

  const addUser = async (user: string, access: AccessLevel) => {
    await apiFetch("/organisations/user/create", { method: "POST", body: { user, access } }, { token, org });
    mutate();
    updateOrgs();
  };

  const updateUser = async (user: string, access: AccessLevel) => {
    await apiFetch("/organisations/user/update", { method: "POST", body: { user, access } }, { token, org });
    mutate();
    updateOrgs();
  };

  const removeUser = async (user: string) => {
    await apiFetch("/organisations/user/remove", { method: "POST", body: { user } }, { token, org });
    mutate();
    updateOrgs();
  };

  const transferOwnership = async (user: string) => {
    await apiFetch("/organisations/user/transfer-ownership", { method: "POST", body: { user } }, { token, org });
    mutate();
    updateOrgs();
  };

  const upsertRole = async (role: string, permissions: string[]) => {
    await apiFetch("/organisations/user/roles/upsert", { method: "POST", body: { role, permissions } }, { token, org });
    mutateRoles();
  };

  if (error) {
    return <div className="p-6">Error loading users</div>;
  }

  if (permissions.isReady && !permissions.can("read_users")) {
    return <div className="p-6">You do not have permission to view organisation users.</div>;
  }

  return (
    <div className="container mx-auto space-y-6 p-6">
      <UserManagement
        users={regularUsers}
        canAddUser={permissions.can("create_user")}
        canUpdateUser={permissions.can("update_user")}
        canRemoveUser={permissions.can("delete_user")}
        canTransferOwnership={permissions.can("transfer_ownership")}
        canManageRoles={canCreateRoles}
        onAddUser={addUser}
        onUpdateUser={updateUser}
        onRemoveUser={removeUser}
        onTransferOwnership={transferOwnership}
        onCreateRole={canCreateRoles ? upsertRole : undefined}
        roles={roleData?.roles || []}
        availablePermissions={permissionData?.permissions || []}
        title="Organisation Users"
        description="Manage users and their access levels for this organisation"
        entityType="organisation"
      />

      {permissions.can("read_service_accounts") && (
        <ServiceAccountsSection
          canCreate={permissions.can("create_service_account")}
          canUpdate={permissions.can("update_service_account")}
          canDelete={permissions.can("delete_service_account")}
          roles={roleData?.roles || []}
        />
      )}
    </div>
  );
}
