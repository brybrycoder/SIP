"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const auth_module_1 = require("./auth/auth.module");
const budget_module_1 = require("./budget/budget.module");
const transactions_module_1 = require("./transactions/transactions.module");
const pantry_module_1 = require("./pantry/pantry.module");
const receipts_module_1 = require("./receipts/receipts.module");
const compare_module_1 = require("./compare/compare.module");
const impact_module_1 = require("./impact/impact.module");
const demo_module_1 = require("./demo/demo.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true
            }),
            auth_module_1.AuthModule,
            budget_module_1.BudgetModule,
            transactions_module_1.TransactionsModule,
            pantry_module_1.PantryModule,
            receipts_module_1.ReceiptsModule,
            compare_module_1.CompareModule,
            impact_module_1.ImpactModule,
            demo_module_1.DemoModule
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map