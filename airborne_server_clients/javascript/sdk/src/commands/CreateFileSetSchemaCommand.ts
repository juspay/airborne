// smithy-typescript generated code
import {
  AirborneClientResolvedConfig,
  ServiceInputTypes,
  ServiceOutputTypes,
} from "../AirborneClient";
import {
  CreateFileSetSchemaRequest,
  FileSetSchema,
} from "../models/models_0";
import {
  de_CreateFileSetSchemaCommand,
  se_CreateFileSetSchemaCommand,
} from "../protocols/Aws_restJson1";
import { getSerdePlugin } from "@smithy/middleware-serde";
import { Command as $Command } from "@smithy/smithy-client";
import { MetadataBearer as __MetadataBearer } from "@smithy/types";

/**
 * @public
 */
export type { __MetadataBearer };
export { $Command };
/**
 * @public
 *
 * The input for {@link CreateFileSetSchemaCommand}.
 */
export interface CreateFileSetSchemaCommandInput extends CreateFileSetSchemaRequest {}
/**
 * @public
 *
 * The output of {@link CreateFileSetSchemaCommand}.
 */
export interface CreateFileSetSchemaCommandOutput extends FileSetSchema, __MetadataBearer {}

/**
 * Create a file set schema: a named, versioned collection of files that can be selected together when building packages and releases. Names are unique within the application; the given files and metadata become its first file set (version 1). Every file key must resolve to an existing file. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AirborneClient, CreateFileSetSchemaCommand } from "airborne-server-sdk"; // ES Modules import
 * // const { AirborneClient, CreateFileSetSchemaCommand } = require("airborne-server-sdk"); // CommonJS import
 * const client = new AirborneClient(config);
 * const input = { // CreateFileSetSchemaRequest
 *   name: "STRING_VALUE", // required
 *   files: [ // FileKeyList // required
 *     "STRING_VALUE",
 *   ],
 *   metadata: "DOCUMENT_VALUE",
 *   organisation: "STRING_VALUE", // required
 *   application: "STRING_VALUE", // required
 * };
 * const command = new CreateFileSetSchemaCommand(input);
 * const response = await client.send(command);
 * // { // FileSetSchema
 * //   name: "STRING_VALUE", // required
 * //   total_versions: Number("long"), // required
 * //   latest_version: Number("int"), // required
 * //   created_at: "STRING_VALUE", // required
 * //   updated_at: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateFileSetSchemaCommandInput - {@link CreateFileSetSchemaCommandInput}
 * @returns {@link CreateFileSetSchemaCommandOutput}
 * @see {@link CreateFileSetSchemaCommandInput} for command's `input` shape.
 * @see {@link CreateFileSetSchemaCommandOutput} for command's `response` shape.
 * @see {@link AirborneClientResolvedConfig | config} for AirborneClient's `config` shape.
 *
 * @throws {@link Unauthorized} (client fault)
 *  Unauthorized error
 *
 * @throws {@link BadRequestError} (client fault)
 *  Bad request error
 *
 * @throws {@link NotFoundError} (client fault)
 *  Not found error
 *
 * @throws {@link InternalServerError} (server fault)
 *  Internal server error
 *
 * @throws {@link ForbiddenError} (client fault)
 *
 * @throws {@link AirborneServiceException}
 * <p>Base exception class for all service exceptions from Airborne service.</p>
 *
 *
 * @public
 */
export class CreateFileSetSchemaCommand extends $Command.classBuilder<CreateFileSetSchemaCommandInput, CreateFileSetSchemaCommandOutput, AirborneClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes>()
      .m(function (this: any, Command: any, cs: any, config: AirborneClientResolvedConfig, o: any) {
          return [

  getSerdePlugin(config, this.serialize, this.deserialize),
      ];
  })
  .s("Airborne", "CreateFileSetSchema", {

  })
  .n("AirborneClient", "CreateFileSetSchemaCommand")
  .f(void 0, void 0)
  .ser(se_CreateFileSetSchemaCommand)
  .de(de_CreateFileSetSchemaCommand)
.build() {
/** @internal type navigation helper, not in runtime. */
declare protected static __types: {
  api: {
      input: CreateFileSetSchemaRequest;
      output: FileSetSchema;
  };
  sdk: {
      input: CreateFileSetSchemaCommandInput;
      output: CreateFileSetSchemaCommandOutput;
  };
};
}
