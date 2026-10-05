// smithy-typescript generated code
import {
  AirborneClient,
  AirborneClientConfig,
} from "./AirborneClient";
import {
  CreateApplicationCommand,
  CreateApplicationCommandInput,
  CreateApplicationCommandOutput,
} from "./commands/CreateApplicationCommand";
import {
  CreateDimensionCommand,
  CreateDimensionCommandInput,
  CreateDimensionCommandOutput,
} from "./commands/CreateDimensionCommand";
import {
  CreateFileCommand,
  CreateFileCommandInput,
  CreateFileCommandOutput,
} from "./commands/CreateFileCommand";
import {
  CreateFileSetCommand,
  CreateFileSetCommandInput,
  CreateFileSetCommandOutput,
} from "./commands/CreateFileSetCommand";
import {
  CreateFileSetSchemaCommand,
  CreateFileSetSchemaCommandInput,
  CreateFileSetSchemaCommandOutput,
} from "./commands/CreateFileSetSchemaCommand";
import {
  CreateOrganisationCommand,
  CreateOrganisationCommandInput,
  CreateOrganisationCommandOutput,
} from "./commands/CreateOrganisationCommand";
import {
  CreatePackageCommand,
  CreatePackageCommandInput,
  CreatePackageCommandOutput,
} from "./commands/CreatePackageCommand";
import {
  CreateReleaseCommand,
  CreateReleaseCommandInput,
  CreateReleaseCommandOutput,
} from "./commands/CreateReleaseCommand";
import {
  DeleteDimensionCommand,
  DeleteDimensionCommandInput,
  DeleteDimensionCommandOutput,
} from "./commands/DeleteDimensionCommand";
import {
  GetFileSetCommand,
  GetFileSetCommandInput,
  GetFileSetCommandOutput,
} from "./commands/GetFileSetCommand";
import {
  GetFileSetSchemaCommand,
  GetFileSetSchemaCommandInput,
  GetFileSetSchemaCommandOutput,
} from "./commands/GetFileSetSchemaCommand";
import {
  GetPackageCommand,
  GetPackageCommandInput,
  GetPackageCommandOutput,
} from "./commands/GetPackageCommand";
import {
  GetReleaseCommand,
  GetReleaseCommandInput,
  GetReleaseCommandOutput,
} from "./commands/GetReleaseCommand";
import {
  GetUserCommand,
  GetUserCommandInput,
  GetUserCommandOutput,
} from "./commands/GetUserCommand";
import {
  ListDimensionsCommand,
  ListDimensionsCommandInput,
  ListDimensionsCommandOutput,
} from "./commands/ListDimensionsCommand";
import {
  ListFileGroupsCommand,
  ListFileGroupsCommandInput,
  ListFileGroupsCommandOutput,
} from "./commands/ListFileGroupsCommand";
import {
  ListFileSetSchemasCommand,
  ListFileSetSchemasCommandInput,
  ListFileSetSchemasCommandOutput,
} from "./commands/ListFileSetSchemasCommand";
import {
  ListFilesCommand,
  ListFilesCommandInput,
  ListFilesCommandOutput,
} from "./commands/ListFilesCommand";
import {
  ListOrganisationsCommand,
  ListOrganisationsCommandInput,
  ListOrganisationsCommandOutput,
} from "./commands/ListOrganisationsCommand";
import {
  ListPackagesCommand,
  ListPackagesCommandInput,
  ListPackagesCommandOutput,
} from "./commands/ListPackagesCommand";
import {
  ListReleasesCommand,
  ListReleasesCommandInput,
  ListReleasesCommandOutput,
} from "./commands/ListReleasesCommand";
import {
  PostLoginCommand,
  PostLoginCommandInput,
  PostLoginCommandOutput,
} from "./commands/PostLoginCommand";
import {
  RequestOrganisationCommand,
  RequestOrganisationCommandInput,
  RequestOrganisationCommandOutput,
} from "./commands/RequestOrganisationCommand";
import {
  ServeReleaseCommand,
  ServeReleaseCommandInput,
  ServeReleaseCommandOutput,
} from "./commands/ServeReleaseCommand";
import {
  ServeReleaseV2Command,
  ServeReleaseV2CommandInput,
  ServeReleaseV2CommandOutput,
} from "./commands/ServeReleaseV2Command";
import {
  UpdateDimensionCommand,
  UpdateDimensionCommandInput,
  UpdateDimensionCommandOutput,
} from "./commands/UpdateDimensionCommand";
import {
  UpdateFileCommand,
  UpdateFileCommandInput,
  UpdateFileCommandOutput,
} from "./commands/UpdateFileCommand";
import {
  UploadFileCommand,
  UploadFileCommandInput,
  UploadFileCommandOutput,
} from "./commands/UploadFileCommand";
import { createAggregatedClient } from "@smithy/smithy-client";
import { HttpHandlerOptions as __HttpHandlerOptions } from "@smithy/types";

const commands = {
  CreateApplicationCommand,
  CreateDimensionCommand,
  CreateFileCommand,
  CreateFileSetCommand,
  CreateFileSetSchemaCommand,
  CreateOrganisationCommand,
  CreatePackageCommand,
  CreateReleaseCommand,
  DeleteDimensionCommand,
  GetFileSetCommand,
  GetFileSetSchemaCommand,
  GetPackageCommand,
  GetReleaseCommand,
  GetUserCommand,
  ListDimensionsCommand,
  ListFileGroupsCommand,
  ListFilesCommand,
  ListFileSetSchemasCommand,
  ListOrganisationsCommand,
  ListPackagesCommand,
  ListReleasesCommand,
  PostLoginCommand,
  RequestOrganisationCommand,
  ServeReleaseCommand,
  ServeReleaseV2Command,
  UpdateDimensionCommand,
  UpdateFileCommand,
  UploadFileCommand,
}

export interface Airborne {
  /**
   * @see {@link CreateApplicationCommand}
   */
  createApplication(
    args: CreateApplicationCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<CreateApplicationCommandOutput>;
  createApplication(
    args: CreateApplicationCommandInput,
    cb: (err: any, data?: CreateApplicationCommandOutput) => void
  ): void;
  createApplication(
    args: CreateApplicationCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateApplicationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDimensionCommand}
   */
  createDimension(
    args: CreateDimensionCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<CreateDimensionCommandOutput>;
  createDimension(
    args: CreateDimensionCommandInput,
    cb: (err: any, data?: CreateDimensionCommandOutput) => void
  ): void;
  createDimension(
    args: CreateDimensionCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateDimensionCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFileCommand}
   */
  createFile(
    args: CreateFileCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<CreateFileCommandOutput>;
  createFile(
    args: CreateFileCommandInput,
    cb: (err: any, data?: CreateFileCommandOutput) => void
  ): void;
  createFile(
    args: CreateFileCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateFileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFileSetCommand}
   */
  createFileSet(
    args: CreateFileSetCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<CreateFileSetCommandOutput>;
  createFileSet(
    args: CreateFileSetCommandInput,
    cb: (err: any, data?: CreateFileSetCommandOutput) => void
  ): void;
  createFileSet(
    args: CreateFileSetCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateFileSetCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFileSetSchemaCommand}
   */
  createFileSetSchema(
    args: CreateFileSetSchemaCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<CreateFileSetSchemaCommandOutput>;
  createFileSetSchema(
    args: CreateFileSetSchemaCommandInput,
    cb: (err: any, data?: CreateFileSetSchemaCommandOutput) => void
  ): void;
  createFileSetSchema(
    args: CreateFileSetSchemaCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateFileSetSchemaCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOrganisationCommand}
   */
  createOrganisation(
    args: CreateOrganisationCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<CreateOrganisationCommandOutput>;
  createOrganisation(
    args: CreateOrganisationCommandInput,
    cb: (err: any, data?: CreateOrganisationCommandOutput) => void
  ): void;
  createOrganisation(
    args: CreateOrganisationCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateOrganisationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePackageCommand}
   */
  createPackage(
    args: CreatePackageCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<CreatePackageCommandOutput>;
  createPackage(
    args: CreatePackageCommandInput,
    cb: (err: any, data?: CreatePackageCommandOutput) => void
  ): void;
  createPackage(
    args: CreatePackageCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreatePackageCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateReleaseCommand}
   */
  createRelease(
    args: CreateReleaseCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<CreateReleaseCommandOutput>;
  createRelease(
    args: CreateReleaseCommandInput,
    cb: (err: any, data?: CreateReleaseCommandOutput) => void
  ): void;
  createRelease(
    args: CreateReleaseCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: CreateReleaseCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDimensionCommand}
   */
  deleteDimension(
    args: DeleteDimensionCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<DeleteDimensionCommandOutput>;
  deleteDimension(
    args: DeleteDimensionCommandInput,
    cb: (err: any, data?: DeleteDimensionCommandOutput) => void
  ): void;
  deleteDimension(
    args: DeleteDimensionCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: DeleteDimensionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFileSetCommand}
   */
  getFileSet(
    args: GetFileSetCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<GetFileSetCommandOutput>;
  getFileSet(
    args: GetFileSetCommandInput,
    cb: (err: any, data?: GetFileSetCommandOutput) => void
  ): void;
  getFileSet(
    args: GetFileSetCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetFileSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFileSetSchemaCommand}
   */
  getFileSetSchema(
    args: GetFileSetSchemaCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<GetFileSetSchemaCommandOutput>;
  getFileSetSchema(
    args: GetFileSetSchemaCommandInput,
    cb: (err: any, data?: GetFileSetSchemaCommandOutput) => void
  ): void;
  getFileSetSchema(
    args: GetFileSetSchemaCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetFileSetSchemaCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPackageCommand}
   */
  getPackage(
    args: GetPackageCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<GetPackageCommandOutput>;
  getPackage(
    args: GetPackageCommandInput,
    cb: (err: any, data?: GetPackageCommandOutput) => void
  ): void;
  getPackage(
    args: GetPackageCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetPackageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetReleaseCommand}
   */
  getRelease(
    args: GetReleaseCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<GetReleaseCommandOutput>;
  getRelease(
    args: GetReleaseCommandInput,
    cb: (err: any, data?: GetReleaseCommandOutput) => void
  ): void;
  getRelease(
    args: GetReleaseCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetReleaseCommandOutput) => void
  ): void;

  /**
   * @see {@link GetUserCommand}
   */
  getUser(): Promise<GetUserCommandOutput>;
  getUser(
    args: GetUserCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<GetUserCommandOutput>;
  getUser(
    args: GetUserCommandInput,
    cb: (err: any, data?: GetUserCommandOutput) => void
  ): void;
  getUser(
    args: GetUserCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: GetUserCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDimensionsCommand}
   */
  listDimensions(
    args: ListDimensionsCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<ListDimensionsCommandOutput>;
  listDimensions(
    args: ListDimensionsCommandInput,
    cb: (err: any, data?: ListDimensionsCommandOutput) => void
  ): void;
  listDimensions(
    args: ListDimensionsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListDimensionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFileGroupsCommand}
   */
  listFileGroups(
    args: ListFileGroupsCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<ListFileGroupsCommandOutput>;
  listFileGroups(
    args: ListFileGroupsCommandInput,
    cb: (err: any, data?: ListFileGroupsCommandOutput) => void
  ): void;
  listFileGroups(
    args: ListFileGroupsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListFileGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFilesCommand}
   */
  listFiles(
    args: ListFilesCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<ListFilesCommandOutput>;
  listFiles(
    args: ListFilesCommandInput,
    cb: (err: any, data?: ListFilesCommandOutput) => void
  ): void;
  listFiles(
    args: ListFilesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListFilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFileSetSchemasCommand}
   */
  listFileSetSchemas(
    args: ListFileSetSchemasCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<ListFileSetSchemasCommandOutput>;
  listFileSetSchemas(
    args: ListFileSetSchemasCommandInput,
    cb: (err: any, data?: ListFileSetSchemasCommandOutput) => void
  ): void;
  listFileSetSchemas(
    args: ListFileSetSchemasCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListFileSetSchemasCommandOutput) => void
  ): void;

  /**
   * @see {@link ListOrganisationsCommand}
   */
  listOrganisations(): Promise<ListOrganisationsCommandOutput>;
  listOrganisations(
    args: ListOrganisationsCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<ListOrganisationsCommandOutput>;
  listOrganisations(
    args: ListOrganisationsCommandInput,
    cb: (err: any, data?: ListOrganisationsCommandOutput) => void
  ): void;
  listOrganisations(
    args: ListOrganisationsCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListOrganisationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPackagesCommand}
   */
  listPackages(
    args: ListPackagesCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<ListPackagesCommandOutput>;
  listPackages(
    args: ListPackagesCommandInput,
    cb: (err: any, data?: ListPackagesCommandOutput) => void
  ): void;
  listPackages(
    args: ListPackagesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListPackagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListReleasesCommand}
   */
  listReleases(
    args: ListReleasesCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<ListReleasesCommandOutput>;
  listReleases(
    args: ListReleasesCommandInput,
    cb: (err: any, data?: ListReleasesCommandOutput) => void
  ): void;
  listReleases(
    args: ListReleasesCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ListReleasesCommandOutput) => void
  ): void;

  /**
   * @see {@link PostLoginCommand}
   */
  postLogin(
    args: PostLoginCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<PostLoginCommandOutput>;
  postLogin(
    args: PostLoginCommandInput,
    cb: (err: any, data?: PostLoginCommandOutput) => void
  ): void;
  postLogin(
    args: PostLoginCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: PostLoginCommandOutput) => void
  ): void;

  /**
   * @see {@link RequestOrganisationCommand}
   */
  requestOrganisation(
    args: RequestOrganisationCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<RequestOrganisationCommandOutput>;
  requestOrganisation(
    args: RequestOrganisationCommandInput,
    cb: (err: any, data?: RequestOrganisationCommandOutput) => void
  ): void;
  requestOrganisation(
    args: RequestOrganisationCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: RequestOrganisationCommandOutput) => void
  ): void;

  /**
   * @see {@link ServeReleaseCommand}
   */
  serveRelease(
    args: ServeReleaseCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<ServeReleaseCommandOutput>;
  serveRelease(
    args: ServeReleaseCommandInput,
    cb: (err: any, data?: ServeReleaseCommandOutput) => void
  ): void;
  serveRelease(
    args: ServeReleaseCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ServeReleaseCommandOutput) => void
  ): void;

  /**
   * @see {@link ServeReleaseV2Command}
   */
  serveReleaseV2(
    args: ServeReleaseV2CommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<ServeReleaseV2CommandOutput>;
  serveReleaseV2(
    args: ServeReleaseV2CommandInput,
    cb: (err: any, data?: ServeReleaseV2CommandOutput) => void
  ): void;
  serveReleaseV2(
    args: ServeReleaseV2CommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: ServeReleaseV2CommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDimensionCommand}
   */
  updateDimension(
    args: UpdateDimensionCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<UpdateDimensionCommandOutput>;
  updateDimension(
    args: UpdateDimensionCommandInput,
    cb: (err: any, data?: UpdateDimensionCommandOutput) => void
  ): void;
  updateDimension(
    args: UpdateDimensionCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateDimensionCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFileCommand}
   */
  updateFile(
    args: UpdateFileCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<UpdateFileCommandOutput>;
  updateFile(
    args: UpdateFileCommandInput,
    cb: (err: any, data?: UpdateFileCommandOutput) => void
  ): void;
  updateFile(
    args: UpdateFileCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UpdateFileCommandOutput) => void
  ): void;

  /**
   * @see {@link UploadFileCommand}
   */
  uploadFile(
    args: UploadFileCommandInput,
    options?: __HttpHandlerOptions,
  ): Promise<UploadFileCommandOutput>;
  uploadFile(
    args: UploadFileCommandInput,
    cb: (err: any, data?: UploadFileCommandOutput) => void
  ): void;
  uploadFile(
    args: UploadFileCommandInput,
    options: __HttpHandlerOptions,
    cb: (err: any, data?: UploadFileCommandOutput) => void
  ): void;

}

/**
 * Service for managing OTA updates and configurations
 * @public
 */
export class Airborne extends AirborneClient implements Airborne {}
createAggregatedClient(commands, Airborne);
