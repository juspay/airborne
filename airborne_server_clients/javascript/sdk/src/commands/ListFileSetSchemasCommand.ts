// smithy-typescript generated code
import {
  AirborneClientResolvedConfig,
  ServiceInputTypes,
  ServiceOutputTypes,
} from "../AirborneClient";
import {
  ListFileSetSchemasRequest,
  ListFileSetSchemasResponse,
} from "../models/models_0";
import {
  de_ListFileSetSchemasCommand,
  se_ListFileSetSchemasCommand,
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
 * The input for {@link ListFileSetSchemasCommand}.
 */
export interface ListFileSetSchemasCommandInput extends ListFileSetSchemasRequest {}
/**
 * @public
 *
 * The output of {@link ListFileSetSchemasCommand}.
 */
export interface ListFileSetSchemasCommandOutput extends ListFileSetSchemasResponse, __MetadataBearer {}

/**
 * List the file set schemas of the application, ordered by name. Supports pagination and an optional name search. Pass the organisation and application in the x-organisation and x-application headers. Requires a bearer token.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AirborneClient, ListFileSetSchemasCommand } from "airborne-server-sdk"; // ES Modules import
 * // const { AirborneClient, ListFileSetSchemasCommand } = require("airborne-server-sdk"); // CommonJS import
 * const client = new AirborneClient(config);
 * const input = { // ListFileSetSchemasRequest
 *   page: Number("int"),
 *   count: Number("int"),
 *   all: true || false,
 *   search: "STRING_VALUE",
 *   organisation: "STRING_VALUE", // required
 *   application: "STRING_VALUE", // required
 * };
 * const command = new ListFileSetSchemasCommand(input);
 * const response = await client.send(command);
 * // { // ListFileSetSchemasResponse
 * //   data: [ // FileSetSchemaList // required
 * //     { // FileSetSchema
 * //       name: "STRING_VALUE", // required
 * //       total_versions: Number("long"), // required
 * //       latest_version: Number("int"), // required
 * //       created_at: "STRING_VALUE", // required
 * //       updated_at: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   total_items: Number("long"), // required
 * //   total_pages: Number("int"), // required
 * // };
 *
 * ```
 *
 * @param ListFileSetSchemasCommandInput - {@link ListFileSetSchemasCommandInput}
 * @returns {@link ListFileSetSchemasCommandOutput}
 * @see {@link ListFileSetSchemasCommandInput} for command's `input` shape.
 * @see {@link ListFileSetSchemasCommandOutput} for command's `response` shape.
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
export class ListFileSetSchemasCommand extends $Command.classBuilder<ListFileSetSchemasCommandInput, ListFileSetSchemasCommandOutput, AirborneClientResolvedConfig, ServiceInputTypes, ServiceOutputTypes>()
      .m(function (this: any, Command: any, cs: any, config: AirborneClientResolvedConfig, o: any) {
          return [

  getSerdePlugin(config, this.serialize, this.deserialize),
      ];
  })
  .s("Airborne", "ListFileSetSchemas", {

  })
  .n("AirborneClient", "ListFileSetSchemasCommand")
  .f(void 0, void 0)
  .ser(se_ListFileSetSchemasCommand)
  .de(de_ListFileSetSchemasCommand)
.build() {
/** @internal type navigation helper, not in runtime. */
declare protected static __types: {
  api: {
      input: ListFileSetSchemasRequest;
      output: ListFileSetSchemasResponse;
  };
  sdk: {
      input: ListFileSetSchemasCommandInput;
      output: ListFileSetSchemasCommandOutput;
  };
};
}
