// smithy-typescript generated code
import {
  AirborneClientResolvedConfig,
  ServiceInputTypes,
  ServiceOutputTypes,
} from "../AirborneClient";
import {
  FileSetSchemaDetail,
  GetFileSetSchemaRequest,
} from "../models/models_0";
import {
  de_GetFileSetSchemaCommand,
  se_GetFileSetSchemaCommand,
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
 * The input for {@link GetFileSetSchemaCommand}.
 */
export interface GetFileSetSchemaCommandInput extends GetFileSetSchemaRequest {}
/**
 * @public
 *
 * The output of {@link GetFileSetSchemaCommand}.
 */
export interface GetFileSetSchemaCommandOutput extends FileSetSchemaDetail, __MetadataBearer {}

/**
 * Get a file set schema by name with one page of its file sets (file keys and metadata per file set), newest first. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AirborneClient, GetFileSetSchemaCommand } from "airborne-server-sdk"; // ES Modules import
 * // const { AirborneClient, GetFileSetSchemaCommand } = require("airborne-server-sdk"); // CommonJS import
 * const client = new AirborneClient(config);
 * const input = { // GetFileSetSchemaRequest
 *   name: "STRING_VALUE", // required
 *   page: Number("int"),
 *   count: Number("int"),
 *   all: true || false,
 *   organisation: "STRING_VALUE", // required
 *   application: "STRING_VALUE", // required
 * };
 * const command = new GetFileSetSchemaCommand(input);
 * const response = await client.send(command);
 * // { // FileSetSchemaDetail
 * //   name: "STRING_VALUE", // required
 * //   versions: [ // FileSetList // required
 * //     { // FileSet
 * //       version: Number("int"), // required
 * //       metadata: "DOCUMENT_VALUE", // required
 * //       files: [ // FileKeyList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       created_at: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   total_items: Number("long"), // required
 * //   total_pages: Number("int"), // required
 * //   created_at: "STRING_VALUE", // required
 * //   updated_at: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetFileSetSchemaCommandInput - {@link GetFileSetSchemaCommandInput}
 * @returns {@link GetFileSetSchemaCommandOutput}
 * @see {@link GetFileSetSchemaCommandInput} for command's `input` shape.
 * @see {@link GetFileSetSchemaCommandOutput} for command's `response` shape.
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
export class GetFileSetSchemaCommand extends $Command.classBuilder<GetFileSetSchemaCommandInput, GetFileSetSchemaCommandOutput, AirborneClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes>()
      .m(function (this: any, Command: any, cs: any, config: AirborneClientResolvedConfig, o: any) {
          return [

  getSerdePlugin(config, this.serialize, this.deserialize),
      ];
  })
  .s("Airborne", "GetFileSetSchema", {

  })
  .n("AirborneClient", "GetFileSetSchemaCommand")
  .f(void 0, void 0)
  .ser(se_GetFileSetSchemaCommand)
  .de(de_GetFileSetSchemaCommand)
.build() {
/** @internal type navigation helper, not in runtime. */
declare protected static __types: {
  api: {
      input: GetFileSetSchemaRequest;
      output: FileSetSchemaDetail;
  };
  sdk: {
      input: GetFileSetSchemaCommandInput;
      output: GetFileSetSchemaCommandOutput;
  };
};
}
