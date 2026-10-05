import { de_ListFileSetSchemasCommand, se_ListFileSetSchemasCommand, } from "../protocols/Aws_restJson1";
import { getSerdePlugin } from "@smithy/middleware-serde";
import { Command as $Command } from "@smithy/smithy-client";
export { $Command };
export class ListFileSetSchemasCommand extends $Command.classBuilder()
    .m(function (Command, cs, config, o) {
    return [
        getSerdePlugin(config, this.serialize, this.deserialize),
    ];
})
    .s("Airborne", "ListFileSetSchemas", {})
    .n("AirborneClient", "ListFileSetSchemasCommand")
    .f(void 0, void 0)
    .ser(se_ListFileSetSchemasCommand)
    .de(de_ListFileSetSchemasCommand)
    .build() {
}
