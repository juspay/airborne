"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateFileSetSchemaCommand = exports.$Command = void 0;
const Aws_restJson1_1 = require("../protocols/Aws_restJson1");
const middleware_serde_1 = require("@smithy/middleware-serde");
const smithy_client_1 = require("@smithy/smithy-client");
Object.defineProperty(exports, "$Command", { enumerable: true, get: function () { return smithy_client_1.Command; } });
class CreateFileSetSchemaCommand extends smithy_client_1.Command.classBuilder()
    .m(function (Command, cs, config, o) {
    return [
        (0, middleware_serde_1.getSerdePlugin)(config, this.serialize, this.deserialize),
    ];
})
    .s("Airborne", "CreateFileSetSchema", {})
    .n("AirborneClient", "CreateFileSetSchemaCommand")
    .f(void 0, void 0)
    .ser(Aws_restJson1_1.se_CreateFileSetSchemaCommand)
    .de(Aws_restJson1_1.de_CreateFileSetSchemaCommand)
    .build() {
}
exports.CreateFileSetSchemaCommand = CreateFileSetSchemaCommand;
