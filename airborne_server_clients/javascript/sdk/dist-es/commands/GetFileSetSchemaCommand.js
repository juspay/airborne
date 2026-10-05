import { de_GetFileSetSchemaCommand, se_GetFileSetSchemaCommand, } from "../protocols/Aws_restJson1";
import { getSerdePlugin } from "@smithy/middleware-serde";
import { Command as $Command } from "@smithy/smithy-client";
export { $Command };
export class GetFileSetSchemaCommand extends $Command.classBuilder()
    .m(function (Command, cs, config, o) {
    return [
        getSerdePlugin(config, this.serialize, this.deserialize),
    ];
})
    .s("Airborne", "GetFileSetSchema", {})
    .n("AirborneClient", "GetFileSetSchemaCommand")
    .f(void 0, void 0)
    .ser(se_GetFileSetSchemaCommand)
    .de(de_GetFileSetSchemaCommand)
    .build() {
}
