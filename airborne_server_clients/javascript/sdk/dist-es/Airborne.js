import { AirborneClient, } from "./AirborneClient";
import { CreateApplicationCommand, } from "./commands/CreateApplicationCommand";
import { CreateDimensionCommand, } from "./commands/CreateDimensionCommand";
import { CreateFileCommand, } from "./commands/CreateFileCommand";
import { CreateFileSetCommand, } from "./commands/CreateFileSetCommand";
import { CreateFileSetSchemaCommand, } from "./commands/CreateFileSetSchemaCommand";
import { CreateOrganisationCommand, } from "./commands/CreateOrganisationCommand";
import { CreatePackageCommand, } from "./commands/CreatePackageCommand";
import { CreateReleaseCommand, } from "./commands/CreateReleaseCommand";
import { DeleteDimensionCommand, } from "./commands/DeleteDimensionCommand";
import { GetFileSetCommand, } from "./commands/GetFileSetCommand";
import { GetFileSetSchemaCommand, } from "./commands/GetFileSetSchemaCommand";
import { GetPackageCommand, } from "./commands/GetPackageCommand";
import { GetReleaseCommand, } from "./commands/GetReleaseCommand";
import { GetUserCommand, } from "./commands/GetUserCommand";
import { ListDimensionsCommand, } from "./commands/ListDimensionsCommand";
import { ListFileGroupsCommand, } from "./commands/ListFileGroupsCommand";
import { ListFileSetSchemasCommand, } from "./commands/ListFileSetSchemasCommand";
import { ListFilesCommand, } from "./commands/ListFilesCommand";
import { ListOrganisationsCommand, } from "./commands/ListOrganisationsCommand";
import { ListPackagesCommand, } from "./commands/ListPackagesCommand";
import { ListReleasesCommand, } from "./commands/ListReleasesCommand";
import { PostLoginCommand, } from "./commands/PostLoginCommand";
import { RequestOrganisationCommand, } from "./commands/RequestOrganisationCommand";
import { ServeReleaseCommand, } from "./commands/ServeReleaseCommand";
import { ServeReleaseV2Command, } from "./commands/ServeReleaseV2Command";
import { UpdateDimensionCommand, } from "./commands/UpdateDimensionCommand";
import { UpdateFileCommand, } from "./commands/UpdateFileCommand";
import { UploadFileCommand, } from "./commands/UploadFileCommand";
import { createAggregatedClient } from "@smithy/smithy-client";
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
};
export class Airborne extends AirborneClient {
}
createAggregatedClient(commands, Airborne);
