import { de_CreateFileSetSchemaCommand, se_CreateFileSetSchemaCommand, } from "../protocols/Aws_restJson1";
import { getSerdePlugin } from "@smithy/middleware-serde";
import { Command as $Command } from "@smithy/smithy-client";
export { $Command };
export class CreateFileSetSchemaCommand extends $Command.classBuilder()
    .m(function (Command, cs, config, o) {
    return [
        getSerdePlugin(config, this.serialize, this.deserialize),
    ];
})
    .s("Airborne", "CreateFileSetSchema", {})
    .n("AirborneClient", "CreateFileSetSchemaCommand")
    .f(void 0, void 0)
    .ser(se_CreateFileSetSchemaCommand)
    .de(de_CreateFileSetSchemaCommand)
    .build() {
}
